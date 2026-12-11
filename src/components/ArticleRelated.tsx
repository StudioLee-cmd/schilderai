import React from 'react';
import Link from 'next/link';
import type { IPost } from '@/utils/posts';

// Northstar own-site template (clusters/seo/own-sites/template): related articles under every article, and one
// "Lees ook" link inside the text after its first section (clusters/seo/own_sites.py related-articles).
// Chosen by subject: the same cluster, the tags and the title and excerpt words the two articles share that few other
// articles carry (a word both titles carry counts twice; a tag or word on more than a quarter of the site's articles,
// such as the trade's own name, says nothing of the subject), and how close the two whole texts are; never the
// article itself, and never two near twins side by side (titles that open with the same uncommon word, as
// "Kleuradvies geven" and "Kleuradvies als dienst", or share half their uncommon words).
const STOP = new Set(['voor', 'naar', 'over', 'door', 'deze', 'maar', 'niet', 'zijn', 'jouw', 'welke', 'wanneer', 'waarom',
    'zonder', 'tussen', 'hebben', 'kunnen', 'moet', 'moeten', 'wordt', 'worden', 'meer', 'minder', 'zelf', 'eerst', 'alle',
    'echt', 'goed', 'beter', 'werkt', 'doen', 'maak', 'maken', 'krijg', 'krijgen', 'zoals', 'waar', 'eerste', 'tweede', 'vaak',
    'elke', 'iedere', 'hoeveel', 'zodat', 'omdat', 'terwijl', 'welk', 'onze', 'jullie', 'heeft', 'gaat', 'komt', 'want',
    'waardoor', 'daarom', 'steeds', 'altijd', 'nooit', 'iets', 'niets', 'veel', 'weinig', 'even', 'daar', 'hier', 'gewoon',
    'soms', 'vooral', 'ieder', 'eigen', 'staat', 'geen', 'eens', 'alleen', 'andere', 'anders', 'dezelfde', 'waren']);

// Dutch joins words (kleur, kleuradvies, kleurkeuze; offerte, offerteproces): a word counts by its first five letters.
const stem = (word: string) => word.slice(0, 5);

function words(text: string): string[] {
    const plain = text.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
    return plain.split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !STOP.has(w)).map(stem);
}

interface Subject { title: string[]; words: Set<string>; titleWords: Set<string>; tags: Set<string>; text: Map<string, number> }
interface Library { common: number; wordSpread: Map<string, number>; tagSpread: Map<string, number>; of: Map<string, Subject> }

const libraries = new Map<string, Library>();

/** Each article's subject, read once per set of articles (every article page of one build asks for the same set). */
function library(posts: IPost[]): Library {
    const key = posts.map((p) => p.slug).sort().join('|');
    const kept = libraries.get(key);
    if (kept) return kept;
    const count = (sets: Iterable<string>[]) => {
        const seen = new Map<string, number>();
        sets.forEach((s) => new Set(s).forEach((x) => seen.set(x, (seen.get(x) || 0) + 1)));
        return seen;
    };
    const raw = posts.map((p) => {
        const bag = new Map<string, number>();
        const add = (list: string[], weight: number) => list.forEach((w) => bag.set(w, (bag.get(w) || 0) + weight));
        const body = (p.content || '').replace(/\]\([^)]*\)|[#*>`|_\[\]-]/g, ' ');
        add(words(body), 1); add(words(p.title), 3); add(words(p.excerpt), 2); add(p.tags.flatMap(words), 2);
        return { post: p, bag, title: words(p.title), tags: new Set(p.tags.map((t) => stem(t.toLowerCase().trim())).filter(Boolean)) };
    });
    const textSpread = count(raw.map((r) => r.bag.keys()));
    const of = new Map<string, Subject>();
    raw.forEach((r) => {
        const text = new Map<string, number>();
        r.bag.forEach((n, w) => {
            const df = textSpread.get(w) || 1;
            if (df < posts.length) text.set(w, (1 + Math.log(n)) * Math.log(posts.length / df));
        });
        const norm = Math.sqrt(Array.from(text.values()).reduce((a, x) => a + x * x, 0)) || 1;
        text.forEach((x, w) => text.set(w, x / norm));
        of.set(r.post.slug, { title: r.title, words: new Set(words(`${r.post.title} ${r.post.excerpt}`)), titleWords: new Set(r.title), tags: r.tags, text });
    });
    const made = {
        common: Math.max(2, Math.floor(posts.length / 4)), of,
        wordSpread: count(Array.from(of.values()).map((s) => s.words)), tagSpread: count(Array.from(of.values()).map((s) => s.tags)),
    };
    libraries.set(key, made);
    return made;
}

/** Every other article, the closest subject first. */
export function rankedRelated(current: IPost, posts: IPost[]): IPost[] {
    const lib = library(posts.some((p) => p.slug === current.slug) ? posts : [current, ...posts]);
    const mine = lib.of.get(current.slug)!;
    const rare = (a: Set<string>, b: Set<string>, spread: Map<string, number>) =>
        Array.from(a).filter((x) => b.has(x) && (spread.get(x) || 0) <= lib.common).length;
    const close = (a: Map<string, number>, b: Map<string, number>) => Array.from(a).reduce((sum, [w, x]) => sum + x * (b.get(w) || 0), 0);
    return posts
        .filter((p) => p.slug !== current.slug)
        .map((p) => {
            const theirs = lib.of.get(p.slug)!;
            return {
                post: p,
                score: (p.cluster && p.cluster === current.cluster ? 3 : 0)
                    + 2 * rare(mine.tags, theirs.tags, lib.tagSpread)
                    + rare(mine.words, theirs.words, lib.wordSpread)
                    + rare(mine.titleWords, theirs.titleWords, lib.wordSpread)
                    + 6 * close(mine.text, theirs.text),
            };
        })
        .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
        .map((x) => x.post);
}

/** Near twins: titles that open with the same uncommon word, or share half their uncommon words. */
function twins(a: IPost, b: IPost, lib: Library): boolean {
    const uncommon = (p: IPost) => (lib.of.get(p.slug)?.title || []).filter((w) => (lib.wordSpread.get(w) || 0) <= lib.common);
    const ta = uncommon(a), tb = uncommon(b);
    if (!ta.length || !tb.length) return false;
    const shared = new Set(ta.filter((w) => tb.includes(w))).size;
    return ta[0] === tb[0] || shared / Math.min(new Set(ta).size, new Set(tb).size) >= 0.5;
}

/** The closest articles, never a near twin of one already shown (skip: shown elsewhere on the page, as the "Lees ook"). */
export function relatedPosts(current: IPost, posts: IPost[], count = 3, skip: string[] = []): IPost[] {
    const lib = library(posts.some((p) => p.slug === current.slug) ? posts : [current, ...posts]);
    const shown = posts.filter((p) => skip.includes(p.slug));
    const out: IPost[] = [];
    for (const p of rankedRelated(current, posts)) {
        if (skip.includes(p.slug) || [...shown, ...out].some((q) => twins(p, q, lib))) continue;
        out.push(p);
        if (out.length === count) break;
    }
    return out;
}

/** The closest article the text does not link to yet: the "Lees ook" link inside the text. */
export function readAlso(current: IPost, posts: IPost[], html: string): IPost | null {
    const linked = (slug: string) => new RegExp(`href="(?:https?://[^"/]+)?/blog/${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/?["#?]`).test(html);
    return rankedRelated(current, posts).find((p) => !linked(p.slug)) || null;
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The article's HTML with the "Lees ook" link after its first section (before its second H2; with one H2, before
 *  that one; with none, at the end). The article's own sentences are left as they are. */
export function withReadAlso(html: string, post: IPost | null): string {
    if (!post) return html;
    const box = `<aside data-read-also class="my-10 rounded-r-xl border-l-4 border-[var(--secondary)] bg-[var(--card-background)] px-5 py-4">`
        + `<p style="margin:0"><strong>Lees ook:</strong> <a href="/blog/${encodeURIComponent(post.slug)}">${escape(post.title)}</a></p></aside>`;
    const heads = Array.from(html.matchAll(/<h2[\s>]/g)).map((m) => m.index ?? 0);
    const at = heads.length >= 2 ? heads[1] : heads.length === 1 && heads[0] > 0 ? heads[0] : html.length;
    return html.slice(0, at) + box + html.slice(at);
}

export default function ArticleRelated({ current, posts, skip = [] }: { current: IPost; posts: IPost[]; skip?: string[] }) {
    const related = relatedPosts(current, posts, 3, skip);
    if (related.length === 0) return null;
    return (
        <section data-related-articles className="mt-12">
            <h2 className="text-2xl font-bold mb-6 text-[var(--foreground)]">Verder lezen</h2>
            <ul className="grid gap-4 md:grid-cols-3">
                {related.map((p) => (
                    <li key={p.slug}>
                        <Link
                            href={`/blog/${p.slug}`}
                            className="block h-full p-5 bg-[var(--card-background)] rounded-2xl border border-[var(--card-border)] hover:border-[var(--secondary)] transition-colors"
                        >
                            <span className="block font-semibold text-[var(--foreground)] mb-2 [overflow-wrap:anywhere]">{p.title}</span>
                            <span className="block text-sm text-[var(--foreground-accent)] line-clamp-3">{p.excerpt}</span>
                            <span className="block mt-3 text-sm font-semibold text-[var(--secondary)]" aria-hidden="true">Lees artikel →</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
