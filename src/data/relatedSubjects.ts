// Northstar own-site template: the subjects the related articles stay within (src/components/ArticleRelated.tsx).
// Written by clusters/seo/own_sites.py related-articles from clusters/seo/own-sites/related-subjects/schilderai.json;
// change that file and run the command again, never this one.
export interface RelatedSubjects {
    subjects: Record<string, { about?: string; label?: string; clusters?: string[]; articles?: string[]; offered?: string[]; except?: string[] }>;
    noCard?: string[];
    apart?: Record<string, string[]>;
}

export const relatedSubjects: RelatedSubjects = {
    "subjects": {
        "uitvoering": {
            "about": "the job itself: preparation, the colour and finish register, extra work, delivery, the customer along the way",
            "label": "de klus zelf",
            "clusters": [
                "bedrijfsvoering",
                "klanttevredenheid"
            ],
            "articles": [
                "meerwerk-schilder-vastleggen-factureren",
                "klantcommunicatie-schilder-vertrouwen",
                "bewonersbrief-schilderwerk-voorbeeld",
                "proefvlak-schilderwerk-vastleggen"
            ]
        },
        "kleuradvies": {
            "about": "colour advice",
            "label": "kleuradvies",
            "clusters": [
                "kleuradvies"
            ],
            "articles": [
                "kleur-afwerkstaat-schilderwerk-voorbeeld"
            ],
            "offered": [
                "kleuradvies-schilder-premium-dienst"
            ]
        },
        "administratie": {
            "about": "invoices, VAT, unpaid bills, terms and extra work on paper",
            "label": "facturen en administratie",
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
            "label": "verzekering en aansprakelijkheid",
            "articles": [
                "aansprakelijkheidsverzekering-schilder",
                "algemene-voorwaarden-schilder"
            ],
            "offered": [
                "administratie-schilder-facturen-boekhouding",
                "uurtarief-berekenen-schilder"
            ]
        },
        "prijzen": {
            "about": "your rate and your prices: working it out, raising it, showing it, the VAT on it",
            "label": "je tarief en je prijzen",
            "clusters": [
                "prijzen-communiceren"
            ],
            "articles": [
                "btw-schilderwerk-offerte-9-of-21"
            ]
        },
        "personeel": {
            "about": "taking people on: apprentices, self-employed painters, recruiting, or office help",
            "label": "personeel aannemen",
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
            "label": "offertes en aanvragen",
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
            "label": "online gevonden worden",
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
            "label": "reviews en reputatie",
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
            "label": "klanten werven en houden",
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
            "about": "social media as a channel to customers; recruiting painters through social media stays with personeel (ux review 11-12: the same split as stukadoorai)",
            "label": "social media voor klanten",
            "clusters": [
                "social-media"
            ],
            "articles": [
                "website-vs-social-media-schilder"
            ],
            "except": [
                "schilders-werven-social-media"
            ]
        },
        "bereikbaar": {
            "about": "the phone on the scaffold, WhatsApp, answering customers' questions, the holiday stop",
            "label": "bereikbaar blijven",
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
            "label": "no-shows en gemiste afspraken",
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
            "label": "software en AI",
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
            "label": "je onderscheiden",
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
            "label": "werk automatiseren",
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
            "kleur-afwerkstaat-schilderwerk-voorbeeld",
            "meerwerk-schilder-vastleggen-factureren",
            "werkvoorbereiding-schildersbedrijf-checklist"
        ],
        "kleuradvies-schilder-premium-dienst": [
            "kleur-afwerkstaat-schilderwerk-voorbeeld"
        ],
        "schilders-werven-social-media": [
            "uurtarief-berekenen-schilder"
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
            "schilderprijzen-website-transparantie",
            "btw-schilderwerk-offerte-9-of-21",
            "tarief-verhogen-schilder"
        ],
        "reviews-website-tonen-schilder-social-proof": [
            "website-vs-social-media-schilder",
            "schilderprijzen-website-transparantie"
        ],
        "werkvoorbereiding-schildersbedrijf-checklist": [
            "oplevering-schilderwerk-checklist",
            "meerwerk-schilder-vastleggen-factureren",
            "klantcommunicatie-schilder-vertrouwen"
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
