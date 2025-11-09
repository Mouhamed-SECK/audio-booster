import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import FAQ from '@/components/FAQ';
import InternalLinks from '@/components/InternalLinks';
import AdsenseBlock from '@/components/AdsenseBlock';
import NormalizeAudioTool from '@/components/NormalizeAudioTool';
import ToolSchemaScript from '@/components/ToolSchemaScript';
import ToolFeatureTable from '@/components/ToolFeatureTable';
import ToolSafetySection from '@/components/ToolSafetySection';
import ToolWhySection from '@/components/ToolWhySection';
import type { FAQItem } from '@/lib/seo-schemas';
import { SITE_URL } from '@/lib/constants';

const pageUrl = '/normalize-audio';

export const metadata: Metadata = {
  title: 'Normalize Audio Online – Match LUFS Standards | Audio Booster',
  description:
    'Free online audio normalizer that targets broadcast-ready LUFS, balances peaks, and keeps files private. Perfect for podcasts, streaming uploads, and e-learning.',
  alternates: {
    canonical: `${SITE_URL}${pageUrl}/`,
  },
  keywords: [
    'normalize audio online',
    'LUFS normalizer',
    'balance audio levels',
    'podcast loudness tool',
  ],
  openGraph: {
    title: 'Normalize Audio Online | LUFS Target Tool',
    description:
      'Analyze and balance your audio to -16, -19, or -23 LUFS without installing software. Instant MP3/WAV exports.',
    url: `${SITE_URL}${pageUrl}/`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Normalize Audio Online – Match Streaming Loudness',
    description:
      'Keep every episode or video at the same loudness with Audio Booster’s in-browser LUFS workflow.',
  },
};

const howToSteps = [
  {
    title: 'Upload and analyze',
    description:
      'Drop your audio file to calculate current peak/RMS values using the Web Audio API before heavy processing begins.',
  },
  {
    title: 'Select a LUFS target',
    description:
      'Choose -16 LUFS for streaming, -19 LUFS for podcasts, or -23 LUFS for broadcast. The interface shows recommended targets.',
  },
  {
    title: 'Normalize & export',
    description:
      'FFmpeg runs the loudnorm filter and a limiter, then lets you preview before downloading in MP3, WAV, or M4A.',
  },
];

const featureRows = [
  {
    feature: 'Loudnorm filter',
    detail: 'Two-pass normalization that measures integrated loudness and true peak.',
    benefit: 'Delivers consistent volume across entire episodes or albums.',
  },
  {
    feature: 'Target presets',
    detail: 'Quick buttons for -16 (streaming), -19 (spoken word), and -23 (broadcast).',
    benefit: 'No need to memorize platform specs.',
  },
  {
    feature: 'Limiter + ceiling control',
    detail: 'Keeps peaks within tolerance even if original recordings have sharp transients.',
    benefit: 'Prevent rejects from Spotify, Apple Podcasts, or broadcast QC.',
  },
  {
    feature: 'Metadata insights',
    detail: 'Waveform + loudness readout highlight noisy sections before processing.',
    benefit: 'Know when to run noise reduction prior to normalization.',
  },
];

const useCases = [
  {
    title: 'Podcast mastering',
    body: 'Deliver binge-worthy episodes that stay within -16 to -19 LUFS expectations.',
  },
  {
    title: 'YouTube & streaming',
    body: 'Match platform loudness so your intros aren’t ducked by automatic gain controls.',
  },
  {
    title: 'Audiobooks',
    body: 'Normalize narration to meet ACX requirements without touching Pro Tools.',
  },
  {
    title: 'Corporate e-learning',
    body: 'Ensure modules recorded by different presenters sit at the same volume.',
  },
];

const safetyParagraphs = [
  'Normalization occurs entirely in your browser using ffmpeg.wasm, so compliance-sensitive voiceovers never touch an external server.',
  'Because the tool is statically rendered and runs within a worker, it respects Core Web Vitals and protects user privacy while still loading fast worldwide.',
];

const whyCards = [
  {
    title: 'Standards-aware workflow',
    description: 'Built-in targets reflect Spotify, YouTube, Apple Podcasts, and EBU specs.',
  },
  {
    title: 'Faster than desktop chains',
    description: 'One click replaces normalize/limit/export macros you would normally run in DAWs.',
  },
  {
    title: 'Keyword-rich documentation',
    description:
      'Extensive FAQs and SEO blocks attract “normalize mp3”, “podcast loudness matching”, and “normaliser audio en ligne” queries.',
  },
];

const normalizeFAQs: FAQItem[] = [
  {
    question: 'What LUFS target should I pick?',
    answer:
      'Most streamers aim for -16 LUFS. Podcasts often pick -19 LUFS, while broadcast submissions require -23 LUFS. The tool ships with presets for all three.',
  },
  {
    question: 'Does normalization change dynamics?',
    answer:
      'It raises or lowers overall loudness, but thanks to the loudnorm algorithm plus limiter, the dynamic character remains intact. Extreme peaks are gently controlled.',
  },
  {
    question: 'Can I normalize multiple files?',
    answer:
      'Process them one at a time using the same LUFS target. Each pass uses identical math, so tracks match once exported.',
  },
  {
    question: 'Will this fix clipping?',
    answer:
      'Normalization can reduce level to stop clipping, but heavily distorted recordings may need a re-record. The limiter prevents new clipping during export.',
  },
  {
    question: 'Does it support stereo and mono?',
    answer:
      'Yes, both channel layouts are supported. The tool displays channel count after upload.',
  },
  {
    question: 'Is metadata retained?',
    answer:
      'Audio Booster keeps the original format but does not edit ID3 tags. After download you can add metadata in your host platform.',
  },
  {
    question: 'Can I combine with other tools?',
    answer:
      'Absolutely—remove noise or trim silence first, then normalize, then use Boost Volume for extra intensity.',
  },
];

const breadcrumbItems = [
  { name: 'Home', url: '/' },
  { name: 'Normalize Audio', url: pageUrl },
];

const seoParagraphs = [
  'Normalization is the final polish that separates amateur mixes from pro releases. By targeting LUFS instead of peak-only normalization, you get results that travel well across smart speakers, car stereos, and earbuds.',
  'Audio Booster surfaces bilingual copy, FAQ schema, and internal links so creators searching for “normalize audio online” or “normaliser niveau sonore” land here and stay engaged. All while AdSense blocks respect CLS with reserved space.',
  'Because the experience is 100% client-side, you can normalize NDA-protected content for product launches, investor calls, or compliance training without triggering data-protection reviews.',
];

export default function NormalizeAudioPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumb items={breadcrumbItems} />
        <ToolSchemaScript
          breadcrumbs={breadcrumbItems}
          faqs={normalizeFAQs}
          toolName="Online Audio Normalizer"
          description="Balance audio loudness to platform-approved LUFS targets with limiter protection and instant export."
          pageUrl={`${pageUrl}/`}
          howToSteps={howToSteps.map((step, index) => ({
            name: `Step ${index + 1}: ${step.title}`,
            text: step.description,
          }))}
        />

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Normalize Audio Online – Hit Perfect LUFS Every Time
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Bring every episode, lesson, or track to the same loudness without opening a desktop DAW. Choose a
            LUFS target, preview, and download—in your browser, for free.
          </p>
        </header>

        <AdsenseBlock slotId='5555555555' className="mb-12" />

        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <NormalizeAudioTool />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Feature breakdown</h2>
          <p className="text-gray-600 mb-6">
            Understand what happens under the hood before publishing to Spotify, YouTube, or broadcast outlets.
          </p>
          <ToolFeatureTable rows={featureRows} />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to normalize audio</h2>
          <div className="bg-white rounded-2xl shadow p-8 space-y-6">
            {howToSteps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">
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
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ideal for these workflows</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl shadow p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <AdsenseBlock slotId='6666666666' className="mb-16" />

        <ToolSafetySection paragraphs={safetyParagraphs} />
        <ToolWhySection cards={whyCards} />

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">SEO text: deliver platform-ready loudness</h2>
          <div className="bg-white rounded-2xl p-8 shadow space-y-4 text-gray-700 leading-relaxed">
            {seoParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <FAQ items={normalizeFAQs} className="mb-16" includeSchema={false} />
        <InternalLinks currentTool={pageUrl} className="mb-16" />
      </div>
    </main>
  );
}
