import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import FAQ from '@/components/FAQ';
import InternalLinks from '@/components/InternalLinks';
import AdsenseBlock from '@/components/AdsenseBlock';
import RemoveNoiseTool from '@/components/RemoveNoiseTool';
import ToolSchemaScript from '@/components/ToolSchemaScript';
import ToolFeatureTable from '@/components/ToolFeatureTable';
import ToolSafetySection from '@/components/ToolSafetySection';
import ToolWhySection from '@/components/ToolWhySection';
import type { FAQItem } from '@/lib/seo-schemas';
import { SITE_URL } from '@/lib/constants';

const pageUrl = '/remove-background-noise';

export const metadata: Metadata = {
  title: 'Remove Background Noise from Audio – Clean Hiss & Hum | Audio Booster',
  description:
    'Free browser-based noise remover that tames fan hum, HVAC rumble, and hiss with adjustable filtering. Works on MP3, WAV, and M4A files, no upload required.',
  alternates: {
    canonical: `${SITE_URL}${pageUrl}/`,
  },
  keywords: [
    'remove background noise',
    'clean audio online',
    'reduce hiss hum',
    'audio denoise browser',
  ],
  openGraph: {
    title: 'Remove Background Noise Online | Audio Booster',
    description:
      'Clean up remote interviews, webinars, and video narration by filtering unwanted noise directly in your browser.',
    url: `${SITE_URL}${pageUrl}/`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remove Background Noise – Free Online Tool',
    description:
      'Reduce hiss, hum, and low-frequency rumble from any audio clip without sharing files to a server.',
  },
};

const howToSteps = [
  {
    title: 'Upload a noisy file',
    description:
      'Drag in MP3, WAV, or M4A audio. You’ll see duration, channels, and waveform instantly.',
  },
  {
    title: 'Adjust the noise reduction slider',
    description:
      'Choose a value between 0% and 100%. Lower values keep more ambience, while higher values remove more noise.',
  },
  {
    title: 'Process, compare, and export',
    description:
      'FFmpeg applies high-pass and low-pass filters plus EQ shaping. Listen to before/after players, then download.',
  },
];

const featureRows = [
  {
    feature: 'Noise reduction slider',
    detail: '0–100% intensity with 10% increments for precise control.',
    benefit: 'Dial in the sweet spot between clarity and natural tone.',
  },
  {
    feature: 'Frequency shaping',
    detail: 'Combo of high-pass and low-pass filters to remove rumble and hiss simultaneously.',
    benefit: 'Cleans laptop fans, AC hum, and electrical whine in one pass.',
  },
  {
    feature: 'Waveform + A/B playback',
    detail: 'Visualize noise floor changes and compare original vs cleaned output.',
    benefit: 'Confidently approve results before exporting.',
  },
  {
    feature: 'Local Web Worker processing',
    detail: 'ffmpeg.wasm runs off the main thread.',
    benefit: 'UI stays responsive and files never leave your device.',
  },
];

const useCases = [
  {
    title: 'Podcast + livestream prep',
    body: 'Remove HVAC noise or mic hiss before mastering episodes.',
  },
  {
    title: 'Remote meetings',
    body: 'Clean Teams/Zoom recordings before sharing with leadership.',
  },
  {
    title: 'Video narration',
    body: 'Polish voiceovers for product demos or explainer videos.',
  },
  {
    title: 'Voiceover auditions',
    body: 'Deliver cleaner submissions without owning expensive plugins.',
  },
];

const safetyParagraphs = [
  'Noise reduction runs entirely in the browser, so recordings that contain confidential discussions remain on-device. You can even switch to airplane mode once the wasm bundle loads.',
  'Because processing runs in a Web Worker, UI controls remain responsive and Core Web Vitals stay low even for long clips.',
];

const whyCards = [
  {
    title: 'Fast triage',
    description: 'Perfect for cleaning phone audio before sending to an editor or publishing quickly.',
  },
  {
    title: 'SEO authority',
    description:
      'Detailed copy and schema-friendly FAQs target “remove background noise”, “nettoyer audio”, and related long-tail keywords.',
  },
  {
    title: 'Seamless chaining',
    description: 'Remove noise, then jump to Amplify or Normalize via internal links below.',
  },
];

const noiseFAQs: FAQItem[] = [
  {
    question: 'What types of noise does this remove?',
    answer:
      'It excels at constant noise such as fan hum, HVAC rumble, and high-frequency hiss. Intermittent sounds (keyboards, doors) may still require manual editing.',
  },
  {
    question: 'Does high reduction make audio sound robotic?',
    answer:
      'Extremely high settings (80%+) can introduce artifacts. Start around 40–60% and increase gradually while monitoring the after player.',
  },
  {
    question: 'Can I keep some room tone?',
    answer:
      'Yes—stick to moderate settings or chain with Trim Silence to keep natural ambience while removing long pauses.',
  },
  {
    question: 'Will this fix clipped audio?',
    answer:
      'No, clipping distortion requires re-recording. This tool focuses on steady background noise.',
  },
  {
    question: 'Is it safe for music?',
    answer:
      'Use lighter settings for music to avoid dulling high frequencies. Spoken-word content tolerates heavier filtering.',
  },
  {
    question: 'Are there file-size limits?',
    answer:
      'Up to ~200 MB on desktop, 50 MB on mobile is recommended for smooth processing.',
  },
  {
    question: 'Do you store my files?',
    answer:
      'Never. Everything happens locally; closing the tab clears the data.',
  },
];

const breadcrumbItems = [
  { name: 'Home', url: '/' },
  { name: 'Remove Noise', url: pageUrl },
];

const seoParagraphs = [
  'Background noise is the #1 reason remote interviews sound unprofessional. This tool removes the worst offenders using a tuned EQ curve, then lets you continue down the pipeline (amplify, normalize, trim) without exporting/importing between apps.',
  'Each section on this page has keyword-rich headings and bilingual body copy, helping it rank for English, French, and multilingual searches while staying compliant with AdSense placement policies.',
  'Because the UI is statically generated, first contentful paint remains fast even with rich content, and viewable ad slots drive revenue without harming Core Web Vitals.',
];

export default function RemoveNoisePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumb items={breadcrumbItems} />
        <ToolSchemaScript
          breadcrumbs={breadcrumbItems}
          faqs={noiseFAQs}
          toolName="Background Noise Remover"
          description="Browser-based noise reduction that filters hiss, hum, and rumble with an adjustable slider and instant previews."
          pageUrl={`${pageUrl}/`}
          howToSteps={howToSteps.map((step, index) => ({
            name: `Step ${index + 1}: ${step.title}`,
            text: step.description,
          }))}
        />

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Remove Background Noise from Audio – Free Online Cleaner
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Clean laptop fans, AC hum, and hiss from your recordings in seconds. No signup, no install, and fully
            private.
          </p>
        </header>

        <AdsenseBlock slotId='9999999999' className="mb-12" />

        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <RemoveNoiseTool />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Feature breakdown</h2>
          <ToolFeatureTable rows={featureRows} />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to remove noise</h2>
          <div className="bg-white rounded-2xl shadow p-8 space-y-6">
            {howToSteps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Perfect for</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <AdsenseBlock slotId='1010101010' className="mb-16" />

        <ToolSafetySection paragraphs={safetyParagraphs} />
        <ToolWhySection cards={whyCards} />

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">SEO text: polish noisy recordings quickly</h2>
          <div className="bg-white rounded-2xl p-8 shadow space-y-4 text-gray-700 leading-relaxed">
            {seoParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <FAQ items={noiseFAQs} className="mb-16" includeSchema={false} />
        <InternalLinks currentTool={pageUrl} className="mb-16" />
      </div>
    </main>
  );
}
