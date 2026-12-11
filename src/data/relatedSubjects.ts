// Northstar own-site template: the subjects the related articles stay within (src/components/ArticleRelated.tsx).
// Written by clusters/seo/own_sites.py related-articles from clusters/seo/own-sites/related-subjects/schilderai.json;
// change that file and run the command again, never this one.
export interface RelatedSubjects {
    subjects: Record<string, { about?: string; clusters?: string[]; articles?: string[]; offered?: string[]; except?: string[] }>;
    noCard?: string[];
    apart?: Record<string, string[]>;
}

export const relatedSubjects: RelatedSubjects = {
    "subjects": {
        "uitvoering": {
            "about": "the job itself: preparation, the colour and finish register, extra work, delivery, the customer along the way",
            "clusters": [
                "bedrijfsvoering",
                "klanttevredenheid"
            ],
            "articles": [
                "meerwerk-schilder-vastleggen-factureren",
                "kleuradvies-schilder-klant-helpen",
                "klantcommunicatie-schilder-vertrouwen"
            ]
        },
        "kleuradvies": {
            "about": "colour advice",
            "clusters": [
                "kleuradvies"
            ]
        },
        "administratie": {
            "about": "invoices, VAT, unpaid bills, terms and extra work on paper",
            "clusters": [
                "administratie"
            ],
            "articles": [
                "meerwerk-schilder-vastleggen-factureren",
                "algemene-voorwaarden-schilder"
            ],
            "except": [
                "aansprakelijkheidsverzekering-schilder"
            ]
        },
        "verzekering-en-aansprakelijkheid": {
            "about": "insurance and liability: what the policy and the terms cover",
            "articles": [
                "aansprakelijkheidsverzekering-schilder",
                "algemene-voorwaarden-schilder"
            ],
            "offered": [
                "administratie-schilder-facturen-boekhouding",
                "uurtarief-berekenen-schilder",
                "zzp-schilder-inhuren-schijnzelfstandigheid"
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
            "about": "taking people on: apprentices, self-employed painters, recruiting, or office help",
            "clusters": [
                "personeel"
            ],
            "articles": [
                "zzp-schilder-inhuren-schijnzelfstandigheid",
                "schilders-werven-social-media"
            ],
            "offered": [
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
            ],
            "except": [
                "schilderrobot-verft-huis"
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
        "bereikbaar": {
            "about": "the phone on the scaffold, WhatsApp, answering customers' questions, the holiday stop",
            "clusters": [
                "voice-ai",
                "sms-whatsapp",
                "klantcommunicatie"
            ],
            "articles": [
                "schildersbedrijf-bereikbaar-vakantie-winterstop"
            ]
        },
        "no-shows": {
            "about": "missed appointments: reminders, cancellations and what a no-show costs",
            "clusters": [
                "no-shows",
                "afspraak-herinneringen"
            ],
            "except": [
                "schildersbedrijf-automatiseren"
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
        "positionering": {
            "about": "standing apart: a niche, a quality mark, a premium service, sustainable paint, the competition in the region, your own name",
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
        },
        "techniek-en-automatisering": {
            "about": "machines and automation taking work off your hands (the 1 April robot article)",
            "articles": [
                "schilderrobot-verft-huis"
            ],
            "offered": [
                "hoe-ai-schilders-helpt",
                "hoe-schilders-met-ai-meer-werk-binnenhalen",
                "schildersbedrijf-automatiseren"
            ]
        }
    },
    "noCard": [
        "schilderrobot-verft-huis"
    ],
    "apart": {
        "kleuradvies-schilder-klant-helpen": [
            "meerwerk-schilder-vastleggen-factureren"
        ],
        "schilders-werven-social-media": [
            "uurtarief-berekenen-schilder",
            "website-vs-social-media-schilder"
        ],
        "bbl-leerling-schilder-aannemen": [
            "uurtarief-berekenen-schilder"
        ],
        "aansprakelijkheidsverzekering-schilder": [
            "administratie-schilder-facturen-boekhouding"
        ],
        "algemene-voorwaarden-schilder": [
            "administratie-schilder-facturen-boekhouding",
            "uurtarief-berekenen-schilder",
            "schilderprijzen-website-transparantie"
        ],
        "btw-schilderwerk-offerte-9-of-21": [
            "klant-betaalt-factuur-niet-schilder",
            "tarief-verhogen-schilder"
        ],
        "oplevering-schilderwerk-checklist": [
            "kleuradvies-schilder-klant-helpen"
        ],
        "keurmerk-schildersbedrijf-aansluiten": [
            "oplevering-schilderwerk-checklist",
            "kleuradvies-schilder-premium-dienst"
        ]
    }
};
