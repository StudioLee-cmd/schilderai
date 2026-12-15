import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { IPost } from '@/utils/posts';
import { relatedSubjects, type RelatedSubjects } from '@/data/relatedSubjects';

// Northstar own-site template (clusters/seo/own-sites/template): related articles under every article, and one
// "Lees ook" link inside the text after its first section (clusters/seo/own_sites.py related-articles).
// On subject first: a card shows only an article that shares one of this article's subjects or that one of them offers (the site's own map,
// src/data/relatedSubjects.ts, written from clusters/seo/own-sites/related-subjects/<site>.json; a site without a map,
// or a cluster the map does not name, keeps its cluster as its subject; two articles the map keeps apart never meet).
// Among those, the same cluster comes first, then an article that shares a subject over one a subject only offers, then
// the article sharing more of its subjects, then the tags and the title and excerpt words the two articles share that few other articles carry (a word both
// titles carry counts twice; a tag or word on more than a quarter of the site's articles, such as the trade's own
// name, says nothing of the subject), and how close the two whole texts are; the date only breaks a tie.
// One rule for the count (ux review 11-12): the best article on subject is the "Lees ook" in the text, the next five on
// subject are the cards, and the cards show five wherever five articles on subject exist. Only when the subject has no
// other article left for a card does the "Lees ook" article come back, as the last card; below three on subject the
// closest of the rest fill up to three. Never the article itself, never an article the map keeps off every card (no_card), and a near
// twin of a card already shown (titles that open with the same uncommon word, as "Kleuradvies geven" and
// "Kleuradvies als dienst", or share half their uncommon words) only after every other article on subject.
// The block: "Meer over <the subject the cards share>" (the map's Dutch label; without one, or with a card off subject,
// "Meer artikelen om verder te lezen"), then the cards, all alike, as the site's /blog cards: the article's own picture
// whole in its 16:9 shape (the site's photos carry their "Gemaakt met AI" label bottom-left, its illustrations their
// subject on the right: a crop would cut one or the other), a touch dimmer in dark mode, its title, its excerpt from
// 640 px and "Lees artikel"; on a phone a row with a small picture.
export const CARDS = 5;
export const LEAST = 3;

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

interface Subject { title: string[]; words: Set<string>; titleWords: Set<string>; tags: Set<string>; text: Map<string, number>; subjects: Set<string>; reach: Set<string> }
interface Library { common: number; wordSpread: Map<string, number>; tagSpread: Map<string, number>; of: Map<string, Subject> }

const libraries = new Map<string, Library>();

/** The subjects an article is read for: each subject of the map that names its cluster or the article itself and does
 *  not except it; none of those, its cluster (or, without one, nothing but the fill). */
export function subjectsOf(post: IPost, map: RelatedSubjects = relatedSubjects): Set<string> {
    const out = new Set<string>();
    Object.entries(map.subjects).forEach(([name, s]) => {
        if ((s.except || []).includes(post.slug)) return;
        if ((post.cluster && (s.clusters || []).includes(post.cluster)) || (s.articles || []).includes(post.slug)) out.add(name);
    });
    if (out.size === 0 && post.cluster) out.add(`cluster:${post.cluster}`);
    return out;
}

/** The subjects whose articles may show this one as a card: its own, and those that offer it (its own cards stay with its
 *  own subjects: "AI of kantoorpersoneel" may sit under the hiring articles while its cards stay on software). */
export function reachOf(post: IPost, map: RelatedSubjects = relatedSubjects): Set<string> {
    const out = subjectsOf(post, map);
    Object.entries(map.subjects).forEach(([name, s]) => {
        if (!(s.except || []).includes(post.slug) && (s.offered || []).includes(post.slug)) out.add(name);
    });
    return out;
}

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
        of.set(r.post.slug, { title: r.title, words: new Set(words(`${r.post.title} ${r.post.excerpt}`)), titleWords: new Set(r.title), tags: r.tags, text, subjects: subjectsOf(r.post), reach: reachOf(r.post) });
    });
    const made = {
        common: Math.max(2, Math.floor(posts.length / 4)), of,
        wordSpread: count(Array.from(of.values()).map((s) => s.words)), tagSpread: count(Array.from(of.values()).map((s) => s.tags)),
    };
    libraries.set(key, made);
    return made;
}

/** Two articles the map keeps apart (read side by side and found off subject although they share a subject). */
function apart(a: IPost, b: IPost, map: RelatedSubjects = relatedSubjects): boolean {
    return (map.apart?.[a.slug] || []).includes(b.slug) || (map.apart?.[b.slug] || []).includes(a.slug);
}

/** True when the two articles share a subject (the cards stay within these while there are enough). */
export function onSubject(current: IPost, other: IPost, posts: IPost[]): boolean {
    const lib = library(posts.some((p) => p.slug === current.slug) ? posts : [current, ...posts]);
    const mine = lib.of.get(current.slug)!.subjects;
    return Array.from(lib.of.get(other.slug)?.reach || []).some((s) => mine.has(s));
}

/** Every other article a card may show: those on subject first, the same cluster first among them, then those that share
 *  a subject over those a subject only offers, then the one sharing more, then the closest. */
export function rankedRelated(current: IPost, posts: IPost[]): IPost[] {
    const lib = library(posts.some((p) => p.slug === current.slug) ? posts : [current, ...posts]);
    const mine = lib.of.get(current.slug)!;
    const hidden = new Set(relatedSubjects.noCard || []);
    const rare = (a: Set<string>, b: Set<string>, spread: Map<string, number>) =>
        Array.from(a).filter((x) => b.has(x) && (spread.get(x) || 0) <= lib.common).length;
    const close = (a: Map<string, number>, b: Map<string, number>) => Array.from(a).reduce((sum, [w, x]) => sum + x * (b.get(w) || 0), 0);
    return posts
        .filter((p) => p.slug !== current.slug && !hidden.has(p.slug) && !apart(current, p))
        .map((p) => {
            const theirs = lib.of.get(p.slug)!;
            const shared = Array.from(theirs.reach).filter((s) => mine.subjects.has(s)).length;
            return {
                post: p,
                subject: shared ? 1 : 0,
                own: Array.from(theirs.subjects).some((s) => mine.subjects.has(s)) ? 1 : 0,
                shared,
                cluster: p.cluster && p.cluster === current.cluster ? 1 : 0,
                score: 2 * rare(mine.tags, theirs.tags, lib.tagSpread)
                    + rare(mine.words, theirs.words, lib.wordSpread)
                    + rare(mine.titleWords, theirs.titleWords, lib.wordSpread)
                    + 6 * close(mine.text, theirs.text),
            };
        })
        .sort((a, b) => b.subject - a.subject || b.cluster - a.cluster || b.own - a.own || b.shared - a.shared || b.score - a.score
            || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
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

/** The cards: up to count articles on subject, a near twin of one already shown (skip: shown elsewhere on the page,
 *  as the "Lees ook") only after every other article on subject; when the subject has no other article left for the
 *  count, the article skipped for the "Lees ook" comes back as the last card; below least, the closest of the rest fill. */
export function relatedPosts(current: IPost, posts: IPost[], count = CARDS, skip: string[] = [], least = LEAST): IPost[] {
    const lib = library(posts.some((p) => p.slug === current.slug) ? posts : [current, ...posts]);
    const shown = posts.filter((p) => skip.includes(p.slug));
    const ranked = rankedRelated(current, posts);
    const fresh = (list: IPost[]) => list.filter((p) => !skip.includes(p.slug));
    const all = ranked.filter((p) => onSubject(current, p, posts));
    const on = fresh(all);
    const rest = fresh(ranked.filter((p) => !onSubject(current, p, posts)));
    const out: IPost[] = [];
    const take = (list: IPost[], limit: number, twinsToo: boolean) => {
        for (const p of list) {
            if (out.length >= limit) break;
            if (out.includes(p) || (!twinsToo && [...shown, ...out].some((q) => twins(p, q, lib)))) continue;
            out.push(p);
        }
    };
    take(on, count, false); take(on, count, true); take(all, count, true); take(rest, least, false); take(rest, least, true);
    return out;
}

/** What the cards are about, in the map's own words: the label of this article's subject that most cards share (one
 *  label: two glued together read as "reviews en reputatie en de klus zelf"); null when a card is off subject or no shared
 *  subject has a label (a site without a map, a cluster the map does not name). */
export function subjectLine(current: IPost, cards: IPost[], posts: IPost[], map: RelatedSubjects = relatedSubjects): string | null {
    if (!cards.length || !cards.every((c) => onSubject(current, c, posts))) return null;
    const lib = library(posts.some((p) => p.slug === current.slug) ? posts : [current, ...posts]);
    const mine = lib.of.get(current.slug)!.subjects;
    const count = new Map<string, number>();
    cards.forEach((c) => (lib.of.get(c.slug)?.reach || new Set<string>()).forEach((s) => {
        if (mine.has(s)) count.set(s, (count.get(s) || 0) + 1);
    }));
    const labels = Array.from(count).sort((a, b) => b[1] - a[1]).map(([s]) => map.subjects[s]?.label?.trim())
        .filter((l): l is string => !!l);
    return labels[0] || null;
}

/** The closest article on subject that the text does not link to yet: the "Lees ook" link inside the text. */
export function readAlso(current: IPost, posts: IPost[], html: string): IPost | null {
    const linked = (slug: string) => new RegExp(`href="(?:https?://[^"/]+)?/blog/${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/?["#?]`).test(html);
    return rankedRelated(current, posts).find((p) => onSubject(current, p, posts) && !linked(p.slug)) || null;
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
    const related = relatedPosts(current, posts, CARDS, skip);
    if (related.length === 0) return null;
    const line = subjectLine(current, related, posts);
    return (
        <section data-related-articles aria-labelledby="related-articles-title" className="mt-16 pt-10 border-t border-[var(--card-border)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--secondary)] mb-2">Verder lezen</p>
            <h2 id="related-articles-title" className="text-2xl md:text-3xl font-bold mb-8 text-[var(--foreground)] [overflow-wrap:anywhere]">
                {line ? `Meer over ${line}` : 'Meer artikelen om verder te lezen'}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                    <li key={p.slug}>
                        <Link
                            href={`/blog/${p.slug}`}
                            className="group flex h-full items-center sm:flex-col sm:items-stretch rounded-2xl border border-[var(--card-border)] bg-[var(--card-background)] overflow-hidden transition-all duration-300 hover:border-[var(--secondary)] hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary)]"
                        >
                            {p.image && (
                                <span className="relative block w-28 sm:w-full aspect-[16/9] shrink-0 overflow-hidden rounded-lg sm:rounded-none ml-3 sm:ml-0">
                                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 250px, (min-width: 640px) 50vw, 112px"
                                        className="object-cover object-left-bottom origin-bottom-left transition-transform duration-500 group-hover:scale-105 dark:brightness-[0.85]" />
                                </span>
                            )}
                            <span className="flex min-w-0 flex-1 flex-col gap-2 p-4 pl-3 sm:pl-4">
                                <span className="block font-semibold leading-snug text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-3 [overflow-wrap:anywhere]">{p.title}</span>
                                <span className="hidden sm:line-clamp-2 text-sm text-[var(--foreground-accent)]">{p.excerpt}</span>
                                <span className="mt-auto pt-1 text-sm font-semibold text-[var(--secondary)]" aria-hidden="true">Lees artikel →</span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
