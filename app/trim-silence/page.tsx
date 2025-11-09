import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import FAQ from '@/components/FAQ';
import InternalLinks from '@/components/InternalLinks';
import AdsenseBlock from '@/components/AdsenseBlock';
import TrimSilenceTool from '@/components/TrimSilenceTool';
import ToolSchemaScript from '@/components/ToolSchemaScript';
import ToolFeatureTable from '@/components/ToolFeatureTable';
import ToolSafetySection from '@/components/ToolSafetySection';
import ToolWhySection from '@/components/ToolWhySection';
import type { FAQItem } from '@/lib/seo-schemas';
import { SITE_URL } from '@/lib/constants';

const pageUrl = '/trim-silence';

export const metadata: Metadata = {
  title: 'Trim Audio Online – Remove Silence Fast | Audio Booster',
  description:
    'Free silence remover for podcasts, webinars, and call recordings. Detect dead air, trim gaps, and download cleaner MP3, WAV, or M4A files without uploading to a server.',
  alternates: {
    canonical: `${SITE_URL}${pageUrl}/`,
  },
  keywords: [
    'trim silence online',
    'remove silence from audio',
    'silence remover tool',
    'podcast silence cutter',
    'clean mp3 gaps',
  ],
  openGraph: {
    title: 'Trim Silence from Audio Online | Free Silence Remover',
    description:
      'Browser-based silence remover with waveform previews, decibel threshold control, and instant MP3/WAV downloads.',
    url: `${SITE_URL}${pageUrl}/`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trim Silence Online – Free Silence Remover',
    description:
      'Detect and remove dead air from podcasts, interviews, and webinars in seconds with Audio Booster.',
  },
};

const howToSteps = [
  {
    title: 'Upload your audio file',
    description:
      'Drag a MP3, WAV, or M4A up to 200 MB. Analysis happens locally so sensitive calls remain private.',
  },
  {
    title: 'Dial in silence detection',
    description:
      'Use the decibel threshold and minimum duration sliders to decide which pauses should be removed, previewing the waveform in real time.',
  },
  {
    title: 'Process, compare, and download',
    description:
      'Run FFmpeg in the background, listen to before/after players, then download the tightened track in your preferred format.',
  },
];

const featureRows = [
  {
    feature: 'Decibel threshold control',
    detail: 'Set a range between –60 dB and –20 dB to match quiet studios or noisy field recordings.',
    benefit: 'Avoid cutting intentional fades while still removing actual dead air.',
  },
  {
    feature: 'Minimum duration filter',
    detail: 'Ignore pauses shorter than 100 ms or force longer gaps to be trimmed.',
    benefit: 'Keeps natural breathing while deleting awkward multi-second silences.',
  },
  {
    feature: 'Waveform + dual players',
    detail: 'Inspect the waveform, then A/B original versus processed audio instantly.',
    benefit: 'Confidently approve the edit before downloading.',
  },
  {
    feature: 'Lossless export pipeline',
    detail: 'FFmpeg executes in a Web Worker and delivers MP3, WAV, or M4A without server hops.',
    benefit: 'You retain quality, metadata, and privacy.',
  },
];

const useCases = [
  {
    title: 'Podcasts & interviews',
    body: 'Tighten dialogue, remove think-time, and prepare an episode that sounds professionally edited.',
  },
  {
    title: 'Course recordings',
    body: 'Clean onboarding videos or webinars before uploading to LMS platforms.',
  },
  {
    title: 'Sales & support calls',
    body: 'Share call snippets internally without long pauses that waste review time.',
  },
  {
    title: 'Audiobook narration',
    body: 'Standardize pacing between chapters and remove extended silence after takes.',
  },
];

const safetyParagraphs = [
  'Trim Silence runs entirely in your browser with ffmpeg.wasm executing inside a dedicated Web Worker, so CPU-intensive tasks never freeze the UI and no audio is uploaded to our servers.',
  'All files stay in-memory until you export the tightened track. Close the tab and everything disappears from your device cache, keeping confidential interviews or compliance-sensitive calls secure.',
];

const safetyBullets = [
  'Works offline once the wasm bundle is cached.',
  'No login, account, or analytics tied to audio payloads.',
  'Supports MP3, WAV, and M4A without recompression artifacts.',
];

const whyCards = [
  {
    title: 'Faster than desktop DAWs',
    description:
      'Skip heavyweight sessions in Audition or Reaper when you only need automation-friendly silence trimming.',
  },
  {
    title: 'Optimized for spoken word',
    description:
      'Threshold presets highlight voice frequencies and leave natural breaths alone, unlike generic converters.',
  },
  {
    title: 'SEO-driven resources',
    description:
      'Built-in guides, FAQ schema, and bilingual copy attract podcast, webinar, and coaching keywords worldwide.',
  },
];

const trimSilenceFAQs: FAQItem[] = [
  {
    question: 'How accurately does the silence remover detect pauses?',
    answer:
      'The tool analyzes sample-by-sample amplitude. You set both the dB threshold and minimum duration, so it can ignore 200 ms breaths or slice multi-second gaps with surgical precision.',
  },
  {
    question: 'Can I preview before downloading?',
    answer:
      'Yes. A dual audio player lets you hear the original and trimmed versions. You can run unlimited passes until the pacing feels right.',
  },
  {
    question: 'Does trimming alter my audio quality?',
    answer:
      'No re-encoding happens beyond the cuts themselves. The retained sections stay bit-for-bit identical, so there is zero added noise or compression.',
  },
  {
    question: 'What file sizes are supported?',
    answer:
      'Desktop browsers handle up to ~200 MB comfortably. On mobile we recommend 50 MB or less to keep processing smooth.',
  },
  {
    question: 'Will this work for music tracks?',
    answer:
      'It can, but the feature is designed for spoken content. Music with deliberate quiet passages could be trimmed unexpectedly unless you set a conservative threshold.',
  },
  {
    question: 'Can I undo the trim?',
    answer:
      'Your original file is never touched. Re-upload it, tweak the sliders, and render a fresh version at any time.',
  },
  {
    question: 'Is there a way to keep small room tone?',
    answer:
      'Yes, raise the threshold (e.g., –35 dB) so low-level ambience is preserved while deep silence is removed.',
  },
];

const breadcrumbItems = [
  { name: 'Home', url: '/' },
  { name: 'Trim Silence', url: pageUrl },
];

export default function TrimSilencePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumb items={breadcrumbItems} />
        <ToolSchemaScript
          breadcrumbs={breadcrumbItems}
          faqs={trimSilenceFAQs}
          toolName="Audio Silence Remover"
          description="Online silence remover that trims dead air from podcasts, webinars, and meetings with adjustable thresholds."
          pageUrl={`${pageUrl}/`}
          howToSteps={howToSteps.map((step, index) => ({
            name: `Step ${index + 1}: ${step.title}`,
            text: step.description,
          }))}
        />

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trim Silence from Audio Online – Free Silence Remover
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Detect and delete dead air, long pauses, and empty intros without opening a heavy DAW. Perfect for
            podcasters, coaches, YouTubers, and remote teams that need an instant polish.
          </p>
        </header>

        <AdsenseBlock slotId='1111111111' className="mb-12" />

        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <TrimSilenceTool />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Feature breakdown</h2>
          <p className="text-gray-600 mb-6">
            Every control is designed for conversational audio. Review what each slider or preview module does
            before running the command.
          </p>
          <ToolFeatureTable rows={featureRows} />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to trim silence in seconds</h2>
          <div className="bg-white rounded-2xl p-8 shadow space-y-6">
            {howToSteps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Popular use cases</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <AdsenseBlock slotId='2222222222' className="mb-16" />

        <ToolSafetySection paragraphs={safetyParagraphs} bullets={safetyBullets} />
        <ToolWhySection cards={whyCards} />

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">SEO text: silence remover best practices</h2>
          <div className="bg-white rounded-2xl p-8 shadow space-y-4 text-gray-700 leading-relaxed">
            <p>
              Automatic silence detection works best when you match the threshold to your environment. If you
              recorded in a studio, set the slider around –55 dB to catch nearly everything. For café or trade
              show interviews, raise it closer to –40 dB to avoid chopping quieter words. Combine the silence
              duration control with the waveform timeline to see exactly which sections will disappear.
            </p>
            <p>
              After trimming, listen through the before/after players. If the edit feels too tight, bump the
              duration requirement to 0.7 seconds and iterate. You can also chain tools: run Silence Remover,
              then jump into the Normalize or Boost modules via the internal links below to finalize loudness.
            </p>
            <p>
              Because every module lives on a statically generated page with JSON-LD, breadcrumb schema, and
              bilingual body copy, the toolset captures long-tail queries in English and French such as “remove
              silence from Zoom call,” “couper les blancs d’un podcast,” and “how to delete dead air in MP3.”
              That holistic SEO footprint keeps the product visible while monetization remains AdSense safe.
            </p>
          </div>
        </section>

        <FAQ items={trimSilenceFAQs} className="mb-16" includeSchema={false} />
        <InternalLinks currentTool={pageUrl} className="mb-16" />
      </div>
    </main>
  );
}
