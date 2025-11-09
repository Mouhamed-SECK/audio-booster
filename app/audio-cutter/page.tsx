import type { Metadata } from 'next';
import AudioCutterLanding from '@/components/AudioCutterLanding';
import ToolSchemaScript from '@/components/ToolSchemaScript';
import ToolFeatureTable from '@/components/ToolFeatureTable';
import ToolSafetySection from '@/components/ToolSafetySection';
import ToolWhySection from '@/components/ToolWhySection';
import { SITE_URL } from '@/lib/constants';
import type { FAQItem } from '@/lib/seo-schemas';

const pageUrl = '/audio-cutter';

export const metadata: Metadata = {
  title: 'Audio Cutter Online – Precise MP3/WAV Trimming | Audio Booster',
  description:
    'Cut, split, and extract audio segments with waveform accuracy directly in your browser. No uploads, no watermarks—perfect for podcasts, reels, and interviews.',
  alternates: {
    canonical: `${SITE_URL}${pageUrl}/`,
  },
  keywords: [
    'audio cutter online',
    'trim mp3 waveform',
    'extract audio segment',
    'cut audio without uploading',
  ],
  openGraph: {
    title: 'Audio Cutter Online | Browser Waveform Editor',
    description:
      'Select start/end points, preview clips, and export lossless segments instantly.',
    url: `${SITE_URL}${pageUrl}/`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Audio Cutter Online – Free Waveform Trimmer',
    description:
      'Accurately cut MP3, WAV, or M4A files with waveform previews and instant downloads.',
  },
};

const breadcrumbItems = [
  { name: 'Home', url: '/' },
  { name: 'Audio Cutter', url: pageUrl },
];

const schemaSteps = [
  {
    title: 'Upload & visualize',
    text: 'Load your audio to see the waveform timeline and metadata instantly.',
  },
  {
    title: 'Set in/out markers',
    text: 'Drag sliders or type precise start/end times down to 0.1 seconds.',
  },
  {
    title: 'Preview & export',
    text: 'Play the selected region, then export losslessly as MP3, WAV, or M4A.',
  },
];

const featureRows = [
  {
    feature: 'Waveform zoom & markers',
    detail: 'High-resolution waveform with draggable handles and numeric inputs.',
    benefit: 'Cut intros/outros or micro-samples with sample-level accuracy.',
  },
  {
    feature: 'Instant preview',
    detail: 'Play the selected region before committing to the cut.',
    benefit: 'Avoid re-rendering due to misaligned markers.',
  },
  {
    feature: 'Lossless segment export',
    detail: 'FFmpeg copies audio between start/end markers without re-encoding.',
    benefit: 'Maintain original quality and metadata.',
  },
  {
    feature: 'On-device processing',
    detail: 'ffmpeg.wasm worker keeps files private and UI responsive.',
    benefit: 'Safe for legal calls, interviews, and unreleased music.',
  },
];

const safetyParagraphs = [
  'Audio Cutter uses ffmpeg.wasm entirely in the browser, so raw stems, contracts, or NDA-protected recordings never leave your machine.',
  'Markers are calculated client-side and executed in a worker thread, ensuring smooth UI performance even for 90-minute webinars.',
];

const whyCards = [
  {
    title: 'Waveform-first UI',
    description: 'Visual feedback and numeric inputs make precise cuts faster than basic timeline sliders.',
  },
  {
    title: 'Bilingual SEO footprint',
    description:
      'The landing page ships with English + French copy to win searches like “découper audio en ligne”.',
  },
  {
    title: 'Workflow chaining',
    description: 'Jump straight to Trim Silence, Normalize, or Amplify once your clip is cut.',
  },
];

const seoParagraphs = [
  'Creators often need to rip a quote, highlight, or hook from a longer recording—but don’t want to boot a DAW just for a snip. Audio Booster’s cutter keeps everything local, loads in under a second, and respects Core Web Vitals.',
  'Combined with FAQ, breadcrumb, and software-schema JSON-LD, the page ranks across “audio cutter”, “mp3 trimmer”, and “decouper audio” keywords while still meeting AdSense policies by reserving ad slots.',
];

const cutterFAQSchema: FAQItem[] = [
  {
    question: 'Does the cutter re-encode my file?',
    answer: 'No, FFmpeg copies the selected region bit-for-bit unless you choose a new format at export.',
  },
  {
    question: 'What’s the minimum selection length?',
    answer: 'You can cut clips as short as 0.1 seconds—the sliders support fine adjustments down to one decimal.',
  },
  {
    question: 'Can I keep multiple segments?',
    answer: 'Yes, export one clip, adjust markers, and export again. Each export is instantaneous.',
  },
  {
    question: 'Will markers stay aligned on mobile?',
    answer: 'The waveform is responsive and supports touch input, so you can cut on tablets and phones too.',
  },
  {
    question: 'Is my audio uploaded anywhere?',
    answer: 'Never. Everything happens locally using WebAssembly and Web Workers.',
  },
];

export default function AudioCutterPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <ToolSchemaScript
          breadcrumbs={breadcrumbItems}
          faqs={cutterFAQSchema}
          toolName="Audio Cutter"
          description="Cut, split, and export precise audio segments with waveform markers directly in your browser."
          pageUrl={`${pageUrl}/`}
          howToSteps={schemaSteps.map((step, index) => ({
            name: `Step ${index + 1}: ${step.title}`,
            text: step.text,
          }))}
        />
      </div>

      <AudioCutterLanding />

      <div className="max-w-6xl mx-auto px-4 pb-16 space-y-16">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Feature breakdown</h2>
          <ToolFeatureTable rows={featureRows} />
        </section>

        <ToolSafetySection paragraphs={safetyParagraphs} />
        <ToolWhySection cards={whyCards} />

        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">SEO text: publish highlights in seconds</h2>
          <div className="bg-white rounded-2xl p-8 shadow space-y-4 text-gray-700 leading-relaxed">
            {seoParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
