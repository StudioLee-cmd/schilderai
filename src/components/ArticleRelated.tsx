import React from 'react';
import Link from 'next/link';
import type { IPost } from '@/utils/posts';

// Northstar own-site template (clusters/seo/own-sites/template): related articles under every article, and one
// "Lees ook" link inside the text after its first section (clusters/seo/own_sites.py related-articles).
// Chosen by subject: the same cluster, then the tags and the title and excerpt words the two articles share that few
// other articles carry, a word both titles carry twice (a tag or word on more than a quarter of the site's articles,
// such as the trade's own name, says nothing of the subject), then the newest; never the article itself.
const STOP = new Set(['voor', 'naar', 'over', 'door', 'deze', 'maar', 'niet', 'zijn', 'jouw', 'welke', 'wanneer', 'waarom',
    'zonder', 'tussen', 'hebben', 'kunnen', 'moet', 'moeten', 'wordt', 'worden', 'meer', 'minder', 'zelf', 'eerst', 'alle',
    'echt', 'goed', 'beter', 'werkt', 'doen', 'maak', 'maken', 'krijg', 'krijgen', 'zoals', 'waar', 'eerste', 'tweede', 'vaak',
    'elke', 'iedere', 'hoeveel', 'zodat', 'omdat', 'terwijl', 'welk', 'onze', 'jullie', 'heeft', 'gaat', 'komt']);

// Dutch joins words (kleur, kleuradvies, kleurkeuze; offerte, offerteproces): a word counts by its first five letters.
const stem = (word: string) => word.slice(0, 5);

function subjectWords(text: string): Set<string> {
    const plain = text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    return new Set(plain.split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !STOP.has(w)).map(stem));
}

function subjectTags(post: IPost): Set<string> {
    return new Set(post.tags.map((t) => t.toLowerCase().trim()).filter(Boolean).map(stem));
}

/** Every other article, the closest subject first. */
export function rankedRelated(current: IPost, posts: IPost[]): IPost[] {
    const others = posts.filter((p) => p.slug !== current.slug);
    const common = Math.max(2, Math.floor(posts.length / 4));
    const spread = (sets: Set<string>[]) => {
        const seen = new Map<string, number>();
        sets.forEach((s) => s.forEach((x) => seen.set(x, (seen.get(x) || 0) + 1)));
        return seen;
    };
    const words = new Map(posts.map((p) => [p.slug, subjectWords(`${p.title} ${p.excerpt}`)]));
    const titles = new Map(posts.map((p) => [p.slug, subjectWords(p.title)]));
    const tags = new Map(posts.map((p) => [p.slug, subjectTags(p)]));
    const wordSpread = spread(Array.from(words.values()));
    const tagSpread = spread(Array.from(tags.values()));
    const mine = { words: subjectWords(`${current.title} ${current.excerpt}`), titles: subjectWords(current.title), tags: subjectTags(current) };
    const shared = (a: Set<string>, b: Set<string> | undefined, spreadOf: Map<string, number>) =>
        Array.from(a).filter((x) => b?.has(x) && (spreadOf.get(x) || 0) <= common).length;
    return others
        .map((p) => ({
            post: p,
            score: (p.cluster && p.cluster === current.cluster ? 3 : 0)
                + 2 * shared(mine.tags, tags.get(p.slug), tagSpread)
                + shared(mine.words, words.get(p.slug), wordSpread)
                + shared(mine.titles, titles.get(p.slug), wordSpread),  // a word both titles carry counts twice
        }))
        .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
        .map((x) => x.post);
}

export function relatedPosts(current: IPost, posts: IPost[], count = 3): IPost[] {
    return rankedRelated(current, posts).slice(0, count);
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
    const related = relatedPosts(current, posts.filter((p) => !skip.includes(p.slug)));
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
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
