
import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google';
import { Source_Sans_3, Manrope, Caveat, Outfit } from "next/font/google";

import Image from "next/image";
import Link from "next/link";

import Container from "@/components/Container";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteDetails } from '@/data/siteDetails';

import { Analytics } from "@vercel/analytics/next"

import "./globals.css";
import Script from 'next/script';

const manrope = Manrope({ subsets: ['latin'] });
const sourceSans = Source_Sans_3({ subsets: ['latin'] });
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  metadataBase: new URL(siteDetails.siteUrl),
  title: siteDetails.metadata.title,
  description: siteDetails.metadata.description,
  openGraph: {
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    url: siteDetails.siteUrl,
    type: 'website',
    locale: 'nl_NL',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 675,
        alt: siteDetails.siteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    images: ['/images/twitter-image.jpg'],
  },
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl-NL" suppressHydrationWarning>
      <body
        className={`${manrope.className} ${sourceSans.className} ${outfit.variable} ${caveat.variable} antialiased`}
      >
        <ThemeProvider>
          {siteDetails.googleAnalyticsId && <GoogleAnalytics gaId={siteDetails.googleAnalyticsId} />}
          <header className="fixed inset-x-0 top-0 z-50 bg-[var(--background)] text-foreground">
            <Container>
              <nav aria-label="Hoofdnavigatie" className="flex min-h-16 items-center justify-between gap-4">
                <Link href="/blog" className="flex items-center gap-2 hover:text-foreground-accent">
                  <Image
                    src={siteDetails.siteLogo}
                    alt={siteDetails.siteName}
                    width={400}
                    height={120}
                    className="h-14 w-auto object-contain logo-dark-filter"
                  />
                  <span>Blog</span>
                </Link>
                <AnimatedThemeToggler />
              </nav>
            </Container>
          </header>
          <main className="max-sm:[&_h1]:hyphens-auto max-sm:[&_h1]:[overflow-wrap:anywhere]">
            {children}
          </main>
          <footer className="bg-hero-background py-8 text-foreground">
            <Container>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm">
                <p>© {new Date().getFullYear()} {siteDetails.siteName}</p>
                <nav aria-label="Juridische informatie" className="flex flex-wrap gap-x-5 gap-y-2">
                  <Link href="/algemene-voorwaarden" className="hover:underline">Algemene voorwaarden</Link>
                  <Link href="/privacy" className="hover:underline">Privacybeleid</Link>
                  <Link href="/legal" className="hover:underline">Bedrijfsgegevens</Link>
                </nav>
              </div>
            </Container>
          </footer>
          <Analytics />
        </ThemeProvider>
        <Script id="partner-sales-guard" strategy="afterInteractive">{String.raw`
          document.addEventListener('click', (event) => {
            const control = event.target?.closest?.('button, a');
            if (!control || control.closest('header, nav')) return;
            if (control.getAttribute('data-allow') === 'true') return;
            if (control instanceof HTMLAnchorElement && control.origin === window.location.origin
                && /^\/blog(?:\/|$)/.test(control.pathname)) return;

            const text = (control.innerText || control.textContent || '').toLowerCase().trim();
            const href = (control.getAttribute('href') || '').toLowerCase();
            const salesAction = /(start gratis|start nu|start voor|start mijn|proefperiode|14 dagen voor|gratis start|gratis proberen|gratis trial|free trial|plan een|book a call|book a demo|kies pakket|kies dit pakket|abonneren|aanmelden|registreer|betaal|bestel|nu kopen|koop nu|begin|aan de slag)/.test(text)
              || /calendly\.com|\/\/cal\.com|tally\.so|checkout|stripe\.com\/pay/.test(href);
            if (!salesAction) return;

            event.preventDefault();
            event.stopImmediatePropagation();
          }, true);
        `}</Script>
      </body>
    </html>
  );
}
// cookie-banner v4
