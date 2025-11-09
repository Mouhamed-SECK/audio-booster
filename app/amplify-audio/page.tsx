import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import FAQ from '@/components/FAQ';
import InternalLinks from '@/components/InternalLinks';
import AdsenseBlock from '@/components/AdsenseBlock';
import AmplifyAudioTool from '@/components/AmplifyAudioTool';
import ToolSchemaScript from '@/components/ToolSchemaScript';
import ToolFeatureTable from '@/components/ToolFeatureTable';
import ToolSafetySection from '@/components/ToolSafetySection';
import ToolWhySection from '@/components/ToolWhySection';
import type { FAQItem } from '@/lib/seo-schemas';
import { SITE_URL } from '@/lib/constants';

const pageUrl = '/amplify-audio';

export const metadata: Metadata = {
  title: 'Amplify Audio Online – Increase Volume Precisely | Audio Booster',
  description:
    'Free online audio amplifier with +/-20 dB gain, limiter protection, waveform preview, and instant MP3/WAV/M4A export. No uploads, no watermark.',
  alternates: {
    canonical: `${SITE_URL}${pageUrl}/`,
  },
  keywords: [
    'amplify audio online',
    'increase mp3 volume',
    'audio gain booster',
    'make audio louder without clipping',
  ],
  openGraph: {
    title: 'Amplify Audio Online | Browser Gain Booster',
    description:
      'Boost quiet recordings or tame loud clips with a precise dB slider, limiter, waveform preview, and before/after players.',
    url: `${SITE_URL}${pageUrl}/`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amplify Audio Online – Free Gain Tool',
    description:
      'Drag in a MP3/WAV/M4A, set the gain slider, preview, and download louder audio without clipping.',
  },
};

const howToSteps = [
  {
    title: 'Drop your file',
    description:
      'Import MP3, WAV, or M4A up to 200 MB. Metadata is read locally, no upload occurs.',
  },
  {
    title: 'Set the gain slider',
    description:
      'Boost up to +20 dB or attenuate down to –20 dB while monitoring the waveform and loudness hints.',
  },
  {
    title: 'Process and download',
    description:
      'FFmpeg applies gain plus a soft limiter to prevent clipping. Compare before/after players, then export.',
  },
];

const featureRows = [
  {
    feature: 'Bi-directional gain slider',
    detail: 'Fine tune loudness in 1 dB increments from –20 dB to +20 dB.',
    benefit: 'Match podcast intros, social clips, or training videos to a consistent level.',
  },
  {
    feature: 'Limiter safety net',
    detail: 'Automatic limiter clamps peaks at –0.5 dBFS when you push gain aggressively.',
    benefit: 'No more harsh distortion when boosting phone recordings.',
  },
  {
    feature: 'Waveform + loudness hints',
    detail: 'Visually inspect transients and see when the limiter engages.',
    benefit: 'Avoid over-processing before exporting.',
  },
  {
    feature: 'Before/after players',
    detail: 'Instant playback of original versus amplified versions.',
    benefit: 'Quickly decide whether to run an additional pass or chain with Normalize.',
  },
];

const useCases = [
  {
    title: 'Voice memos & interviews',
    body: 'Boost quiet iPhone or Android recordings so every word is intelligible.',
  },
  {
    title: 'Screen recordings',
    body: 'Raise tutorial narration or webinar replays captured at low volume.',
  },
  {
    title: 'Social media clips',
    body: 'Hit recommended loudness for TikTok, Reels, or Shorts so viewers stop scrolling.',
  },
  {
    title: 'Customer support snippets',
    body: 'Amplify training clips before sharing with onboarding cohorts.',
  },
];

const safetyParagraphs = [
  'Amplify Audio executes fully in your browser using ffmpeg.wasm inside a Web Worker. That means the UI stays responsive and your audio never leaves the device.',
  'A built-in limiter keeps peaks below 0 dBFS even when you stack multiple gain passes, so you can send louder content to streaming platforms without rejection.',
];

const whyCards = [
  {
    title: 'Precision without DAW bloat',
    description: 'Skip loading a full Ableton or Audacity session just to nudge volume a few decibels.',
  },
  {
    title: 'Limiter-aware workflow',
    description: 'See when the limiter works and adjust accordingly, unlike blind “make louder” buttons elsewhere.',
  },
  {
    title: 'Global SEO coverage',
    description: 'English and French copy, FAQ schema, and internal linking target amplifier keywords worldwide.',
  },
];

const amplifyAudioFAQs: FAQItem[] = [
  {
    question: 'How much can I safely amplify my audio?',
    answer:
      'Most dialogue tolerates +6 to +12 dB before hitting the limiter. Music stems may require smaller boosts. Start with +8 dB, preview, then re-run if necessary.',
  },
  {
    question: 'What is the difference between amplify and normalize?',
    answer:
      'Amplify applies a fixed gain that you choose. Normalize analyzes the entire file and hits a LUFS target. Use Amplify for quick adjustments, normalize for broadcast compliance.',
  },
  {
    question: 'Can I reduce volume too?',
    answer:
      'Yes, slide into the negatives (e.g., –5 dB) to tame overly loud clips and prevent clipping before further processing.',
  },
  {
    question: 'Will boosting add noise?',
    answer:
      'It raises everything—including background noise. Run the Remove Noise module first if you need a cleaner floor.',
  },
  {
    question: 'Does this tool change file format?',
    answer:
      'By default it keeps the same format, but you can download as MP3, WAV, or M4A regardless of the source.',
  },
  {
    question: 'Is there a file size limit?',
    answer:
      'We recommend 200 MB on desktop and 50 MB on mobile. Larger files may work but take longer to process.',
  },
  {
    question: 'Do I need an account?',
    answer:
      'No login, no watermark, and no paywall—just open the page and start amplifying.',
  },
];

const breadcrumbItems = [
  { name: 'Home', url: '/' },
  { name: 'Amplify Audio', url: pageUrl },
];

const seoParagraphs = [
  'Boosting volume is the fastest way to make remote interviews and UGC content sound more professional. Audio Booster gives you the same gain control as a DAW but strips away everything else, so you spend your energy listening rather than configuring buses. Because the processing is deterministic, you can document your dB setting and repeat it across a batch of assets.',
  'If you create content for YouTube or Spotify, pair Amplify with the Normalize tool to hit –14 to –16 LUFS, then route into the Boost module for subtle limiting. Internal links below help you hop between modules without hunting across tabs.',
  'For French-speaking teams, the interface adapts automatically via the language toggle, and every section is translated. That keeps rankings strong on Google.fr for queries such as “augmenter volume mp3” and “amplifier audio en ligne” while maintaining excellent Core Web Vitals.',
];

export default function AmplifyAudioPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumb items={breadcrumbItems} />
        <ToolSchemaScript
          breadcrumbs={breadcrumbItems}
          faqs={amplifyAudioFAQs}
          toolName="Online Audio Amplifier"
          description="Increase or decrease audio volume by up to 20 dB with limiter protection, waveform preview, and instant export."
          pageUrl={`${pageUrl}/`}
          howToSteps={howToSteps.map((step, index) => ({
            name: `Step ${index + 1}: ${step.title}`,
            text: step.description,
          }))}
        />

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Amplify Audio Online – Increase Volume without Clipping
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Boost or reduce loudness with precise dB control, limiter protection, and instant previews. Perfect
            for creators, educators, and support teams polishing voice notes or training clips.
          </p>
        </header>

        <AdsenseBlock slotId='3333333333' className="mb-12" />

        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <AmplifyAudioTool />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Feature breakdown</h2>
          <p className="text-gray-600 mb-6">
            Each control is tuned for spoken-word content but works equally well for stems or field recordings.
          </p>
          <ToolFeatureTable rows={featureRows} />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to amplify audio</h2>
          <div className="bg-white rounded-2xl shadow p-8 space-y-6">
            {howToSteps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Perfect for these scenarios</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <AdsenseBlock slotId='4444444444' className="mb-16" />

        <ToolSafetySection paragraphs={safetyParagraphs} />
        <ToolWhySection cards={whyCards} />

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">SEO text: boost quiet recordings safely</h2>
          <div className="bg-white rounded-2xl p-8 shadow space-y-4 text-gray-700 leading-relaxed">
            {seoParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <FAQ items={amplifyAudioFAQs} className="mb-16" includeSchema={false} />
        <InternalLinks currentTool={pageUrl} className="mb-16" />
      </div>
    </main>
  );
}
