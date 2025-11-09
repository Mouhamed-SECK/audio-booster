import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { I18nProvider } from '@/components/I18nProvider';
import Navbar from '@/components/Navbar';
import {
  ADSENSE_CLIENT,
  DEFAULT_OG_IMAGE,
  GA_MEASUREMENT_ID,
  SITE_NAME,
  SITE_URL,
} from '@/lib/constants';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} – Free Online Audio Tools`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Trim silence, normalize loudness, boost volume, cut clips, and clean noise entirely in your browser. No uploads, no accounts, fully private audio mastering toolkit.',
  keywords: [
    'trim audio online',
    'remove silence',
    'amplify audio',
    'web audio tools',
    'browser audio editor',
    'normalize loudness',
    'boost mp3 volume',
  ],
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} – Free Online Audio Tools`,
    description:
      'Client-side suite for trimming silence, normalizing loudness, boosting gain, and cleaning noise without uploading files.',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Audio Booster waveform interface preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} – Free Online Audio Tools`,
    description:
      'Instant audio editing toolkit: trim silence, normalize LUFS, amplify, and clean noise completely offline.',
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" crossOrigin="" />
        <link rel="prefetch" href="/ffmpeg/ffmpeg-core.js" as="script" />
        <link
          rel="prefetch"
          href="/ffmpeg/ffmpeg-core.wasm"
          as="fetch"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${manrope.variable} font-sans bg-[var(--background)] text-[var(--foreground)]`}>
        {ADSENSE_CLIENT && (
          <Script
            id="adsense-loader"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}

        {GA_MEASUREMENT_ID && (
          <>
            <Script
              id="ga-script"
              async
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="ga-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
                `,
              }}
            />
          </>
        )}

        <ThemeProvider>
          <I18nProvider>
            <Navbar />
            {children}
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
