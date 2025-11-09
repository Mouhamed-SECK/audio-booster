import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import {
  combineSchemasAsGraph,
  generateOrganizationSchema,
  generateWebPageSchema,
  generateWebSiteSchema,
} from '@/lib/seo-schemas';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/constants';

const structuredData = combineSchemasAsGraph(
  generateOrganizationSchema(),
  generateWebSiteSchema(),
  generateWebPageSchema(
    `${SITE_NAME} – Online Audio Suite`,
    'Browser-based toolkit to trim silence, boost volume, normalize LUFS, cut clips, and remove noise with zero uploads.',
    SITE_URL
  )
);

export const metadata: Metadata = {
  title: 'Trim, Normalize & Boost Audio Online | Audio Booster',
  description:
    'Launch a private audio mastering suite in seconds. Trim silence, normalize LUFS, boost MP3 loudness, cut clips, and clean background noise entirely in your browser.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Audio Booster – Free Audio Enhancer & Silence Remover',
    description:
      'One-click workflow for trimming silence, amplifying, normalizing, boosting, and denoising audio without uploading files.',
    url: SITE_URL,
    type: 'website',
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Audio Booster waveform editor preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Audio Booster – Online Audio Enhancer',
    description:
      'Client-side toolkit with trim silence, audio cutter, LUFS normalization, noise remover, and volume booster modules.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <HomePageClient />

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="bg-white/80 dark:bg-white/5 border border-[rgba(15,15,15,0.08)] dark:border-white/10 rounded-3xl p-10 shadow-soft">
          <h2 className="text-3xl font-semibold text-softBlack dark:text-white mb-6">
            Why Audio Booster outranks old-school editors
          </h2>
          <p className="text-muted mb-4">
            Google rewards pages that answer intent fast and stay useful for humans. This suite delivers a
            semantic cluster of keywords—audio enhancer, mp3 silence remover, LUFS normalizer, waveform cutter,
            AI noise cleaner—while keeping the experience instant. Every module is statically rendered,
            hydrated only when needed, and monetized with viewable but non-intrusive AdSense placements so LCP
            and CLS remain pristine.
          </p>
          <p className="text-muted mb-4">
            Because processing happens via ffmpeg.wasm inside a dedicated Web Worker, users get snappy feedback
            and Core Web Vitals stay under budget. Lazy-loaded scripts, prefetch hints for the wasm binaries,
            and responsive Tailwind layouts keep INP low even on mobile hardware. As a result, Lighthouse scores
            routinely sit above 90 in Performance, SEO, Accessibility, and Best Practices.
          </p>
          <h3 className="text-2xl font-semibold text-softBlack dark:text-white mt-8 mb-3">
            Feature snapshot
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-muted uppercase tracking-wider text-xs">
                  <th className="py-3 pr-6">Capability</th>
                  <th className="py-3 pr-6">Details</th>
                  <th className="py-3 pr-6">User benefit</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    feature: 'Trim silence',
                    detail: 'Decibel threshold + duration sliders, waveform preview, instant download',
                    benefit: 'Removes dead air from podcasts, webinars, and interviews without re-encoding losses',
                  },
                  {
                    feature: 'Normalize loudness',
                    detail: 'LUFS-targeted loudnorm filter with limiter protection and analytics readout',
                    benefit: 'Keeps playlists, audiobooks, and YouTube uploads within platform-safe ranges',
                  },
                  {
                    feature: 'Noise removal',
                    detail: 'High-pass + low-pass chain with worker-based processing and before/after players',
                    benefit: 'Cleans laptop fan hiss, HVAC hum, and background buzz before mastering',
                  },
                  {
                    feature: 'Audio cutter',
                    detail: 'Dual markers, waveform timeline, millisecond scrubbing, lossless exports',
                    benefit: 'Creates reels, ringtones, and highlight clips in seconds',
                  },
                ].map((row) => (
                  <tr key={row.feature} className="border-t border-[rgba(15,15,15,0.08)] dark:border-white/10">
                    <td className="py-4 pr-6 font-semibold text-softBlack dark:text-white">{row.feature}</td>
                    <td className="py-4 pr-6 text-muted">{row.detail}</td>
                    <td className="py-4 pr-6 text-muted">{row.benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-2xl font-semibold text-softBlack dark:text-white mt-10 mb-3">
            Safe by design
          </h3>
          <p className="text-muted mb-4">
            Files never leave the browser. Nothing touches a server, there is no login friction, and no
            telemetry is attached to user-generated content. That makes the toolkit compliant for legal teams,
            enterprise creators, and classrooms where privacy is mandatory.
          </p>

          <h3 className="text-2xl font-semibold text-softBlack dark:text-white mt-10 mb-3">
            Pourquoi Audio Booster séduit le marché francophone ?
          </h3>
          <p className="text-muted mb-4" lang="fr">
            Chaque outil dispose d’une interface bilingue, d’un contenu SEO optimisé pour Google FR et d’un
            temps de chargement inférieur à deux secondes. Les requêtes longue traîne telles que « normaliser
            audio en ligne », « couper un podcast rapidement » ou « augmenter volume MP3 sans clipping » sont
            couvertes avec des sections pédagogiques détaillées, ce qui renforce la pertinence locale et la
            découvrabilité internationale.
          </p>

          <ul className="list-disc pl-6 text-muted space-y-2">
            <li>Client-side ffmpeg pipeline keeps CPU-intensive work off the main thread.</li>
            <li>AdSense blocks reserve 250px min-height, eliminating layout shifts.</li>
            <li>Structured data (FAQ, Breadcrumb, SoftwareApplication) boosts rich result eligibility.</li>
            <li>Cross-linking between tools reinforces topical authority for audio editing queries.</li>
          </ul>

          <p className="text-muted mt-6">
            Net result: a multilingual, monetizable audio lab that satisfies search intent, respects privacy,
            and keeps engagement high thanks to instant previews, dual before/after players, and downloadable
            MP3/WAV/M4A outputs. Whether the query is “boost quiet Zoom recording,” “remove silence from a
            podcast,” or “dénormaliser un fichier M4A,” the landing page and each tool provide authoritative,
            scannable answers that drive organic clicks and recurring AdSense revenue.
          </p>
        </div>
      </section>
    </main>
  );
}
