import React from 'react';
import { siteDetails } from '@/data/siteDetails';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllPosts, getPostBySlug, getPostHtml } from '@/utils/posts';
import { postLastmod } from '@/utils/lastmod';
import { getAuthorBySlug } from '@/data/authors';
import Container from '@/components/Container';
import BlogContent from '@/components/BlogContent';
import { articleLayout, arrangeArticle } from '@/utils/articleLayout';
import '@/utils/articleLayout.css';
import { scrollableWide } from '@/utils/articleHtml';
import ArticleRelated, { prepareArticleEnding } from '@/components/ArticleRelated';
import { FiArrowLeft, FiClock } from 'react-icons/fi';
import AiLabel, { aiLabelId } from '@/components/AiLabel';
import { isRealisticAi, labelPictures } from '@/utils/aiPicture';

const SITE_URL = 'https://www.schilderai.nl';

const articleDate = new Intl.DateTimeFormat('nl-NL', {
    timeZone: 'Europe/Amsterdam',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
});

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
    { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return {};
    const url = `${SITE_URL}/blog/${slug}`;
    const image = post.image?.startsWith('http') ? post.image : `${SITE_URL}${post.image}`;
    return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: url },
        openGraph: {
            title: post.title,
            description: post.excerpt,
            url,
            type: 'article',
            publishedTime: post.date,
            modifiedTime: postLastmod(post).toISOString(),
            locale: 'nl_NL',
            siteName: SITE_URL.replace('https://www.', ''),
            images: [{ url: image }],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt,
            images: [image],
        },
    };
}

const BlogPostPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const articleHtml = await getPostHtml(slug);
    const allPosts = getAllPosts();
    const { contentHtml, recommendation } = prepareArticleEnding(post, allPosts, articleHtml, SITE_URL);
    const layout = articleLayout(slug);
    const heroIsAi = isRealisticAi(post.image);
    const author = getAuthorBySlug(post.authorSlug);

    const postUrl = `${SITE_URL}/blog/${slug}`;
    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        url: postUrl,
        datePublished: post.date,
        dateModified: postLastmod(post).toISOString(),
        image: post.image?.startsWith('http') ? post.image : `${SITE_URL}${post.image}`,
        author: {
            '@type': 'Person',
            name: author ? author.name : 'Tim van der Lee',
        },
        publisher: {
            '@type': 'Organization',
            name: siteDetails.siteName,
            url: SITE_URL,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}${siteDetails.siteLogo}` },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
        inLanguage: 'nl',
    };
    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
        ],
    };

    return (
        <div className="py-24 md:pt-52 bg-[var(--background)]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <Container className="max-w-4xl">
                <div className="mb-8">
                    <Link href="/blog" className="inline-flex items-center text-sm font-medium text-[var(--foreground-accent)] hover:text-[var(--secondary)] transition-colors">
                        <FiArrowLeft className="mr-2" />
                        Terug naar overzicht
                    </Link>
                </div>

                <div data-cover={layout?.cover}>
                    <div className="relative h-[200px] md:h-[400px] w-full rounded-2xl overflow-hidden mb-8 shadow-sm" data-plate>
                    <Image
                            src={post.image} sizes="(min-width: 960px) 768px, 100vw"
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                            aria-describedby={heroIsAi ? aiLabelId(post.image) : undefined}
                        />
                        {heroIsAi && <AiLabel id={aiLabelId(post.image)} />}
                </div>

                <div data-heading>
                    <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-[var(--foreground)] leading-tight !hyphens-none [overflow-wrap:anywhere]">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--foreground-accent)] mb-8 pb-8 border-b border-[var(--card-border)]">
                        {author && (
                            <div className="flex items-center gap-2 whitespace-nowrap">
                                <Image
                                    src={author.image}
                                    alt=""
                                    width={32}
                                    height={32}
                                    className="rounded-full"
                                />
                                <span>{author.name}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-2 whitespace-nowrap">
                            <FiClock size={18} aria-hidden="true" />
                            <time dateTime={post.date}>{articleDate.format(new Date(post.date))}</time>
                        </div>
                        {post.updated && (
                            <div className="whitespace-nowrap">
                                Bijgewerkt <time dateTime={post.updated}>{articleDate.format(new Date(post.updated))}</time>
                            </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map(tag => (
                                <span key={tag} className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    </div>
                    </div>
                </div>
                <div className="max-w-3xl mx-auto" data-story={layout?.cover} data-summary={layout?.summary}
                     data-quote={layout?.quote} data-table={layout?.table} data-related={layout?.related}>
                    <BlogContent content={labelPictures(arrangeArticle(scrollableWide(contentHtml), post.image, layout))} />
                    {layout?.related === "before" && <ArticleRelated current={post} posts={allPosts} recommendation={recommendation} />}

                    {layout?.related !== "before" && <ArticleRelated current={post} posts={allPosts} recommendation={recommendation} />}
                </div>
            </Container>
        </div>
    );
};

export default BlogPostPage;
