// Northstar own-site template: the subjects the related articles stay within (src/components/ArticleRelated.tsx).
// Written by clusters/seo/own_sites.py related-articles from clusters/seo/own-sites/related-subjects/schilderai.json;
// change that file and run the command again, never this one.
export interface RelatedSubjects {
    subjects: Record<string, { about?: string; clusters?: string[]; articles?: string[]; except?: string[] }>;
    noCard?: string[];
    apart?: Record<string, string[]>;
}

export const relatedSubjects: RelatedSubjects = {
    "subjects": {
        "uitvoering": {
            "about": "the job itself: preparation, colour and finish, extra work, delivery",
            "clusters": [
                "bedrijfsvoering",
                "klanttevredenheid"
            ],
            "articles": [
                "meerwerk-schilder-vastleggen-factureren",
                "algemene-voorwaarden-schilder",
                "kleuradvies-schilder-klant-helpen",
                "klantcommunicatie-schilder-vertrouwen"
            ]
        },
        "administratie": {
            "about": "invoices, VAT, insurance, unpaid bills, terms and extra work on paper",
            "clusters": [
                "administratie"
            ],
            "articles": [
                "meerwerk-schilder-vastleggen-factureren",
                "algemene-voorwaarden-schilder"
            ]
        },
        "prijzen": {
            "about": "your rate and your prices: working it out, raising it, showing it, the VAT on it",
            "clusters": [
                "prijzen-communiceren"
            ],
            "articles": [
                "btw-schilderwerk-offerte-9-of-21",
                "algemene-voorwaarden-schilder"
            ]
        },
        "personeel": {
            "about": "hiring, apprentices, self-employed help, the office and what an hour of work costs",
            "clusters": [
                "personeel"
            ],
            "articles": [
                "zzp-schilder-inhuren-schijnzelfstandigheid",
                "schilders-werven-social-media",
                "schilder-ai-vs-personeel",
                "uurtarief-berekenen-schilder"
            ]
        },
        "offertes-en-leads": {
            "about": "from request to signed quote",
            "clusters": [
                "offerte-proces",
                "lead-opvolging"
            ],
            "articles": [
                "offerteaanvraag-formulier-schilder-vragen"
            ],
            "except": [
                "meerwerk-schilder-vastleggen-factureren",
                "algemene-voorwaarden-schilder"
            ]
        },
        "gevonden-worden": {
            "about": "the website, Google and being found",
            "clusters": [
                "vindbaarheid",
                "google-bedrijfsprofiel",
                "website-conversie",
                "portfolio"
            ],
            "articles": [
                "landingspagina-per-plaats-schilder",
                "reviews-website-tonen-schilder-social-proof",
                "schilderprijzen-website-transparantie",
                "concurrentieanalyse-schilder-gaten-in-regio"
            ]
        },
        "reviews-en-reputatie": {
            "about": "reviews, reputation and the proof a new customer reads",
            "clusters": [
                "review-automatisering",
                "online-reputatie"
            ],
            "articles": [
                "oplevering-schilderwerk-checklist",
                "keurmerk-schildersbedrijf-aansluiten"
            ]
        },
        "klanten-werven-en-houden": {
            "about": "marketing: social media, referrals, returning customers, partners, the quiet season",
            "clusters": [
                "social-media",
                "mond-tot-mondreclame",
                "crm-klantbeheer",
                "email-marketing",
                "branding",
                "samenwerkingen"
            ],
            "articles": [
                "leadgeneratie-schilder",
                "website-vs-social-media-schilder",
                "werkspot-alternatief-schilder",
                "winterdip-schilder-opdrachten-laagseizoen"
            ],
            "except": [
                "zzp-schilder-inhuren-schijnzelfstandigheid"
            ]
        },
        "bereikbaar-en-klantcontact": {
            "about": "the phone on the scaffold, WhatsApp, reminders, no-shows and keeping customers informed",
            "clusters": [
                "voice-ai",
                "sms-whatsapp",
                "afspraak-herinneringen",
                "no-shows",
                "klantcommunicatie"
            ],
            "articles": [
                "schildersbedrijf-bereikbaar-vakantie-winterstop"
            ]
        },
        "software-en-ai": {
            "about": "software, apps, AI and automating the office",
            "clusters": [
                "ai-automatisering",
                "tools-uitleg"
            ],
            "articles": [
                "elite-schilder-app",
                "schildersbedrijf-automatiseren",
                "administratie-schilder-facturen-boekhouding",
                "ai-telefoniste-voor-schilders"
            ]
        },
        "social-media": {
            "about": "social media as a channel, for customers and for new painters",
            "clusters": [
                "social-media"
            ],
            "articles": [
                "schilders-werven-social-media",
                "website-vs-social-media-schilder"
            ]
        },
        "kleur-en-afwerking": {
            "about": "colour advice, paints and finishes as a service",
            "clusters": [
                "kleuradvies",
                "verduurzaming"
            ],
            "articles": [
                "schilder-specialisatie-niches-meer-omzet"
            ]
        },
        "positionering": {
            "about": "standing apart: a niche, a quality mark, a premium service, the competition in the region, your own name",
            "clusters": [
                "specialisatie",
                "certificering",
                "concurrentieanalyse",
                "branding"
            ],
            "articles": [
                "kleuradvies-schilder-premium-dienst",
                "verduurzaming-schilder-isolerend-schilderwerk"
            ]
        }
    },
    "noCard": [
        "schilderrobot-verft-huis"
    ],
    "apart": {
        "aansprakelijkheidsverzekering-schilder": [
            "meerwerk-schilder-vastleggen-factureren"
        ],
        "kleuradvies-schilder-klant-helpen": [
            "algemene-voorwaarden-schilder",
            "meerwerk-schilder-vastleggen-factureren"
        ],
        "schilders-werven-social-media": [
            "uurtarief-berekenen-schilder"
        ]
    }
};
