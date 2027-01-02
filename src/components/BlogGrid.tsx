"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/aansprakelijkheidsverzekering-schilder.jpg": "/images/blog/aansprakelijkheidsverzekering-schilder-2.jpg",
    "/images/blog/administratie-schilder-facturen-boekhouding.jpg": "/images/blog/administratie-schilder-facturen-boekhouding-2.jpg",
    "/images/blog/afspraak-herinneringen-schilder.jpg": "/images/blog/afspraak-herinneringen-schilder-2.jpg",
    "/images/blog/ai-telefoniste-voor-schilders.png": "/images/blog/ai-telefoniste-voor-schilders-2.jpg",
    "/images/blog/algemene-voorwaarden-schilder.jpg": "/images/blog/algemene-voorwaarden-schilder-2.jpg",
    "/images/blog/bbl-leerling-schilder-aannemen.jpg": "/images/blog/bbl-leerling-schilder-aannemen-2.jpg",
    "/images/blog/beste-software-voor-schilders-2026.png": "/images/blog/beste-software-voor-schilders-2026-2.jpg",
    "/images/blog/bewonersbrief-schilderwerk-voorbeeld.jpg": "/images/blog/bewonersbrief-schilderwerk-voorbeeld-2.jpg",
    "/images/blog/binnenschilderwerk-plannen-per-ruimte.jpg": "/images/blog/binnenschilderwerk-plannen-per-ruimte-2.jpg",
    "/images/blog/btw-schilderwerk-offerte-9-of-21.jpg": "/images/blog/btw-schilderwerk-offerte-9-of-21-2.jpg",
    "/images/blog/buitenschilderwerk-uitstellen-weer-dagbeslissing.jpg": "/images/blog/buitenschilderwerk-uitstellen-weer-dagbeslissing-2.jpg",
    "/images/blog/concurrentieanalyse-schilder-gaten-in-regio.jpg": "/images/blog/concurrentieanalyse-schilder-gaten-in-regio-2.jpg",
    "/images/blog/eerste-indruk-schilderklant-opdracht.jpg": "/images/blog/eerste-indruk-schilderklant-opdracht-2.jpg",
    "/images/blog/eerste-review-vragen-schilder-timing.jpg": "/images/blog/eerste-review-vragen-schilder-timing-2.jpg",
    "/images/blog/elite-schilder-app.png": "/images/blog/elite-schilder-app-2.jpg",
    "/images/blog/email-marketing-schilder-onderhoud.png": "/images/blog/email-marketing-schilder-onderhoud-2.jpg",
    "/images/blog/gevonden-worden-chatgpt-schilder.jpg": "/images/blog/gevonden-worden-chatgpt-schilder-2.jpg",
    "/images/blog/google-bedrijfsprofiel-schilder-lokaal.png": "/images/blog/google-bedrijfsprofiel-schilder-lokaal-2.jpg",
    "/images/blog/google-bedrijfsprofiel-schilder-optimaliseren.jpg": "/images/blog/google-bedrijfsprofiel-schilder-optimaliseren-2.jpg",
    "/images/blog/google-reviews-schilder-meer-klussen.jpg": "/images/blog/google-reviews-schilder-meer-klussen-2.jpg",
    "/images/blog/herstelpunten-schilderwerk-toewijzen.jpg": "/images/blog/herstelpunten-schilderwerk-toewijzen-2.jpg",
    "/images/blog/hoe-ai-schilders-helpt.png": "/images/blog/hoe-ai-schilders-helpt-2.jpg",
    "/images/blog/hoe-schilders-meer-klanten-vinden-via-google.png": "/images/blog/hoe-schilders-meer-klanten-vinden-via-google-2.jpg",
    "/images/blog/hoe-schilders-met-ai-meer-werk-binnenhalen.png": "/images/blog/hoe-schilders-met-ai-meer-werk-binnenhalen-2.jpg",
    "/images/blog/jaarschema-schilderonderhoud-gebouwen-voorbeeld.jpg": "/images/blog/jaarschema-schilderonderhoud-gebouwen-voorbeeld-2.jpg",
    "/images/blog/keurmerk-schildersbedrijf-aansluiten.jpg": "/images/blog/keurmerk-schildersbedrijf-aansluiten-2.jpg",
    "/images/blog/klant-betaalt-factuur-niet-schilder.jpg": "/images/blog/klant-betaalt-factuur-niet-schilder-2.jpg",
    "/images/blog/klantcommunicatie-schilder-vertrouwen.png": "/images/blog/klantcommunicatie-schilder-vertrouwen-2.jpg",
    "/images/blog/kleur-afwerkstaat-schilderwerk-voorbeeld.jpg": "/images/blog/kleur-afwerkstaat-schilderwerk-voorbeeld-2.jpg",
    "/images/blog/kleuradvies-schilder-klant-helpen.jpg": "/images/blog/kleuradvies-schilder-klant-helpen-2.jpg",
    "/images/blog/kleuradvies-schilder-premium-dienst.png": "/images/blog/kleuradvies-schilder-premium-dienst-2.jpg",
    "/images/blog/klusio-vs-schilderai-eerlijke-vergelijking.png": "/images/blog/klusio-vs-schilderai-eerlijke-vergelijking-2.jpg",
    "/images/blog/landingspagina-per-plaats-schilder.jpg": "/images/blog/landingspagina-per-plaats-schilder-2.jpg",
    "/images/blog/leadgeneratie-schilder.png": "/images/blog/leadgeneratie-schilder-2.jpg",
    "/images/blog/leads-opvolgen-schilder-snelheid.jpg": "/images/blog/leads-opvolgen-schilder-snelheid-2.jpg",
    "/images/blog/meer-google-reviews-als-schilder.png": "/images/blog/meer-google-reviews-als-schilder-2.jpg",
    "/images/blog/meerjarenonderhoudsplan-schilderwerk-vve.jpg": "/images/blog/meerjarenonderhoudsplan-schilderwerk-vve-2.jpg",
    "/images/blog/meerwerk-schilder-vastleggen-factureren.jpg": "/images/blog/meerwerk-schilder-vastleggen-factureren-2.jpg",
    "/images/blog/mond-tot-mondreclame-schilder.png": "/images/blog/mond-tot-mondreclame-schilder-2.jpg",
    "/images/blog/nacalculatie-schilderwerk-per-bouwdeel.jpg": "/images/blog/nacalculatie-schilderwerk-per-bouwdeel-2.jpg",
    "/images/blog/negatieve-review-reageren-schilder.jpg": "/images/blog/negatieve-review-reageren-schilder-2.jpg",
    "/images/blog/no-show-kosten-schilder-omzetverlies-berekenen.jpg": "/images/blog/no-show-kosten-schilder-omzetverlies-berekenen-2.jpg",
    "/images/blog/no-shows-schildersbedrijf-verminderen.jpg": "/images/blog/no-shows-schildersbedrijf-verminderen-2.jpg",
    "/images/blog/no-shows-voorkomen-schilder.jpg": "/images/blog/no-shows-voorkomen-schilder-2.jpg",
    "/images/blog/offerte-opvolgen-schilder-opdracht.jpg": "/images/blog/offerte-opvolgen-schilder-opdracht-2.jpg",
    "/images/blog/offerte-proces-schilder-verbeteren.jpg": "/images/blog/offerte-proces-schilder-verbeteren-2.jpg",
    "/images/blog/offerteaanvraag-formulier-schilder-vragen.jpg": "/images/blog/offerteaanvraag-formulier-schilder-vragen-2.jpg",
    "/images/blog/offertes-schilder-meer-klussen-winnen.png": "/images/blog/offertes-schilder-meer-klussen-winnen-2.jpg",
    "/images/blog/offertes-winnen-schilder-concurrentie.jpg": "/images/blog/offertes-winnen-schilder-concurrentie-2.jpg",
    "/images/blog/onderhoudsinspectie-buitenschilderwerk-vastleggen.jpg": "/images/blog/onderhoudsinspectie-buitenschilderwerk-vastleggen-2.jpg",
    "/images/blog/online-reputatie-schilder.png": "/images/blog/online-reputatie-schilder-2.jpg",
    "/images/blog/oplevering-schilderwerk-checklist.jpg": "/images/blog/oplevering-schilderwerk-checklist-2.jpg",
    "/images/blog/personal-branding-schilder-regio.png": "/images/blog/personal-branding-schilder-regio-2.jpg",
    "/images/blog/ploegoverdracht-schilderwerk-per-bouwdeel.jpg": "/images/blog/ploegoverdracht-schilderwerk-per-bouwdeel-2.jpg",
    "/images/blog/portfolio-website-schilder-voor-na-fotos.png": "/images/blog/portfolio-website-schilder-voor-na-fotos-2.jpg",
    "/images/blog/proefvlak-schilderwerk-vastleggen.jpg": "/images/blog/proefvlak-schilderwerk-vastleggen-2.jpg",
    "/images/blog/reistijd-scheiden-nacalculatie-schilder.jpg": "/images/blog/reistijd-scheiden-nacalculatie-schilder-2.jpg",
    "/images/blog/reserveklus-ploegrooster-schilder-vrije-dag.jpg": "/images/blog/reserveklus-ploegrooster-schilder-vrije-dag-2.jpg",
    "/images/blog/reviews-automatiseren-schilder.jpg": "/images/blog/reviews-automatiseren-schilder-2.jpg",
    "/images/blog/reviews-website-tonen-schilder-social-proof.jpg": "/images/blog/reviews-website-tonen-schilder-social-proof-2.jpg",
    "/images/blog/samenwerken-als-schilder-partnerschappen.png": "/images/blog/samenwerken-als-schilder-partnerschappen-2.png",
    "/images/blog/schilder-ai-vs-personeel.png": "/images/blog/schilder-ai-vs-personeel-2.jpg",
    "/images/blog/schilder-annuleringsbeleid-minder-afzeggingen.jpg": "/images/blog/schilder-annuleringsbeleid-minder-afzeggingen-2.jpg",
    "/images/blog/schilder-google-maps-lokale-seo.jpg": "/images/blog/schilder-google-maps-lokale-seo-2.jpg",
    "/images/blog/schilder-leads-online-binnenhalen.jpg": "/images/blog/schilder-leads-online-binnenhalen-2.jpg",
    "/images/blog/schilder-offerte-doorlooptijd-inkorten.jpg": "/images/blog/schilder-offerte-doorlooptijd-inkorten-2.jpg",
    "/images/blog/schilder-open-offertes-opvolging.jpg": "/images/blog/schilder-open-offertes-opvolging-2.jpg",
    "/images/blog/schilder-specialisatie-niches-meer-omzet.jpg": "/images/blog/schilder-specialisatie-niches-meer-omzet-2.jpg",
    "/images/blog/schilderprijzen-website-transparantie.png": "/images/blog/schilderprijzen-website-transparantie-2.jpg",
    "/images/blog/schilderrobot-verft-huis.jpg": "/images/blog/schilderrobot-verft-huis-2.jpg",
    "/images/blog/schilders-werven-social-media.jpg": "/images/blog/schilders-werven-social-media-2.jpg",
    "/images/blog/schildersbedrijf-automatiseren.jpg": "/images/blog/schildersbedrijf-automatiseren-2.jpg",
    "/images/blog/schildersbedrijf-bereikbaar-vakantie-winterstop.jpg": "/images/blog/schildersbedrijf-bereikbaar-vakantie-winterstop-2.jpg",
    "/images/blog/schilderwebsite-leadmachine.png": "/images/blog/schilderwebsite-leadmachine-2.jpg",
    "/images/blog/sleutelbeheer-schilderwerk-bewoonde-woningen.jpg": "/images/blog/sleutelbeheer-schilderwerk-bewoonde-woningen-2.jpg",
    "/images/blog/social-media-schilders-klanten.png": "/images/blog/social-media-schilders-klanten-2.jpg",
    "/images/blog/social-media-voor-schilders.png": "/images/blog/social-media-voor-schilders-2.jpg",
    "/images/blog/steigerhuur-afmelden-ophalen-eindfactuur.jpg": "/images/blog/steigerhuur-afmelden-ophalen-eindfactuur-2.jpg",
    "/images/blog/stelpost-schilderwerk-offerte-afrekenen.jpg": "/images/blog/stelpost-schilderwerk-offerte-afrekenen-2.jpg",
    "/images/blog/tarief-verhogen-schilder.jpg": "/images/blog/tarief-verhogen-schilder-2.jpg",
    "/images/blog/terugkerende-klanten-schilder.png": "/images/blog/terugkerende-klanten-schilder-2.jpg",
    "/images/blog/uurtarief-berekenen-schilder.jpg": "/images/blog/uurtarief-berekenen-schilder-2.jpg",
    "/images/blog/veelgestelde-vragen-klanten-schilder.jpg": "/images/blog/veelgestelde-vragen-klanten-schilder-2.jpg",
    "/images/blog/verduurzaming-schilder-isolerend-schilderwerk.png": "/images/blog/verduurzaming-schilder-isolerend-schilderwerk-2.jpg",
    "/images/blog/verflevering-controleren-voor-vertrek-ploeg.jpg": "/images/blog/verflevering-controleren-voor-vertrek-ploeg-2.jpg",
    "/images/blog/verfrestanten-registreren-schildersbedrijf.jpg": "/images/blog/verfrestanten-registreren-schildersbedrijf-2.jpg",
    "/images/blog/vindbaarheid-schilder-meer-klanten-via-google.jpg": "/images/blog/vindbaarheid-schilder-meer-klanten-via-google-2.jpg",
    "/images/blog/voicemail-tekst-schilder-voorbeelden.jpg": "/images/blog/voicemail-tekst-schilder-voorbeelden-2.jpg",
    "/images/blog/voorbereidingsuren-binnenschilderwerk-ramen.jpg": "/images/blog/voorbereidingsuren-binnenschilderwerk-ramen-2.jpg",
    "/images/blog/voortgangsstaat-vve-schilderwerk-per-blok.jpg": "/images/blog/voortgangsstaat-vve-schilderwerk-per-blok-2.jpg",
    "/images/blog/vve-schilderwerk-herplannen-goedgekeurde-fasering.jpg": "/images/blog/vve-schilderwerk-herplannen-goedgekeurde-fasering-2.jpg",
    "/images/blog/website-schilder-wat-moet-erop.jpg": "/images/blog/website-schilder-wat-moet-erop-2.jpg",
    "/images/blog/website-vs-social-media-schilder.jpg": "/images/blog/website-vs-social-media-schilder-2.jpg",
    "/images/blog/werkbon-schilder-voorbeeld-kozijn.jpg": "/images/blog/werkbon-schilder-voorbeeld-kozijn-2.jpg",
    "/images/blog/werkinstructie-intrekken-schildersbedrijf.jpg": "/images/blog/werkinstructie-intrekken-schildersbedrijf-2.jpg",
    "/images/blog/werkspot-alternatief-schilder.jpg": "/images/blog/werkspot-alternatief-schilder-2.jpg",
    "/images/blog/werkvoorbereiding-schildersbedrijf-checklist.jpg": "/images/blog/werkvoorbereiding-schildersbedrijf-checklist-2.jpg",
    "/images/blog/whatsapp-business-schilder-klantvragen-fotos.jpg": "/images/blog/whatsapp-business-schilder-klantvragen-fotos-2.jpg",
    "/images/blog/whatsapp-business-schilder.jpg": "/images/blog/whatsapp-business-schilder-2.jpg",
    "/images/blog/winterdip-schilder-opdrachten-laagseizoen.png": "/images/blog/winterdip-schilder-opdrachten-laagseizoen-2.jpg",
    "/images/blog/zzp-schilder-inhuren-schijnzelfstandigheid.jpg": "/images/blog/zzp-schilder-inhuren-schijnzelfstandigheid-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
