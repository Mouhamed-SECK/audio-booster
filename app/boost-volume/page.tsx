import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import FAQ from '@/components/FAQ';
import InternalLinks from '@/components/InternalLinks';
import AdsenseBlock from '@/components/AdsenseBlock';
import BoostVolumeTool from '@/components/BoostVolumeTool';
import ToolSchemaScript from '@/components/ToolSchemaScript';
import ToolFeatureTable from '@/components/ToolFeatureTable';
import ToolSafetySection from '@/components/ToolSafetySection';
import ToolWhySection from '@/components/ToolWhySection';
import type { FAQItem } from '@/lib/seo-schemas';
import { SITE_URL } from '@/lib/constants';

const pageUrl = '/boost-volume';

export const metadata: Metadata = {
  title: 'Boost Volume Online – Maximize Loudness Safely | Audio Booster',
  description:
    'Free volume booster with limiter protection, waveform preview, and instant download. Make MP3, WAV, or M4A files louder without clipping or distortion.',
  alternates: {
    canonical: `${SITE_URL}${pageUrl}/`,
  },
  keywords: [
    'boost volume online',
    'make audio louder',
    'volume booster mp3',
    'increase audio loudness safely',
  ],
  openGraph: {
    title: 'Boost Volume Online | Loudness Maximizer',
    description:
      'Push your recordings louder with limiter-protected gain, waveform preview, and before/after players—all inside the browser.',
    url: `${SITE_URL}${pageUrl}/`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boost Volume Online – Free Loudness Maximizer',
    description:
      'Raise MP3, WAV, or M4A loudness with automatic limiting so you never introduce distortion.',
  },
};

const howToSteps = [
  {
    title: 'Upload your source',
    description:
      'Drop a MP3, WAV, or M4A and review metadata such as channel count, duration, and waveform.',
  },
  {
    title: 'Choose boost intensity',
    description:
      'Set the boost slider between 0 and +20 dB. A limiter engages automatically to protect peaks.',
  },
  {
    title: 'Process and export',
    description:
      'FFmpeg applies volume + alimiter filters inside a worker. Listen to the louder version, then download.',
  },
];

const featureRows = [
  {
    feature: 'Limiter-backed gain',
    detail: 'Boost slider feeds ffmpeg’s alimiter, clamping peaks at -0.5 dBFS.',
    benefit: 'You get more loudness without crunchy distortion.',
  },
  {
    feature: 'Waveform inspection',
    detail: 'Visualize transients and see if you need to run noise reduction first.',
    benefit: 'Avoid boosting hiss or hum unknowingly.',
  },
  {
    feature: 'Before/after comparison',
    detail: 'Dual audio players with matching transport controls.',
    benefit: 'Instantly validate that dialogue or vocals cut through.',
  },
  {
    feature: 'Multi-format export',
    detail: 'Download in MP3, WAV, or M4A regardless of the input format.',
    benefit: 'Deliver louder files to any platform without re-uploading elsewhere.',
  },
];

const useCases = [
  {
    title: 'Phone & voice memo rescues',
    body: 'Boost quiet interviews or field notes so they are usable in documentaries or socials.',
  },
  {
    title: 'Livestream repurposing',
    body: 'Raise highlight clips from Twitch/YouTube Live to platform-recommended loudness.',
  },
  {
    title: 'Legacy audio archives',
    body: 'Give new life to decades-old cassettes or training tapes without touching the master.',
  },
  {
    title: 'Short-form content',
    body: 'Ensure TikTok and Reels clips start strong even on tiny phone speakers.',
  },
];

const safetyParagraphs = [
  'Unlike raw amplification, Boost Volume adds intelligent limiting. Peaks never exceed digital headroom, so you can confidently push +15 dB for phone recordings without blowing out the waveform.',
  'Processing happens locally via ffmpeg.wasm, so private meetings, compliance calls, or embargoed content never leave your machine.',
];

const whyCards = [
  {
    title: 'Limiter-first approach',
    description: 'Many online boosters just multiply samples. Audio Booster chains gain plus alimiter for pro results.',
  },
  {
    title: 'Multi-language SEO',
    description: 'English + French copy and schema help capture “augmenter volume audio” searches abroad.',
  },
  {
    title: 'Workflow hand-offs',
    description: 'Internal links let you trim, normalize, or denoise in one session before boosting.',
  },
];

const boostVolumeFAQs: FAQItem[] = [
  {
    question: 'How much can I boost before damaging audio?',
    answer:
      'Most spoken-word recordings tolerate +12 to +15 dB after noise removal. For music, stay closer to +8 dB to preserve dynamics.',
  },
  {
    question: 'Is this the same as amplify?',
    answer:
      'Amplify applies gain you set manually. Boost adds automatic limiting so you can push harder without clipping.',
  },
  {
    question: 'Does boosting increase noise?',
    answer:
      'Yes, everything gets louder. Run Remove Noise first if your file has hiss, air conditioning rumble, or hum.',
  },
  {
    question: 'Can I stack boosts?',
    answer:
      'You can. After the first pass, re-import the louder file and run another smaller boost if needed.',
  },
  {
    question: 'Does the tool keep stereo width?',
    answer:
      'Absolutely—channel configuration stays identical to the source file.',
  },
  {
    question: 'Do I need to log in or pay?',
    answer:
      'No accounts, no watermark, and no file-size based paywalls. It’s fully free.',
  },
  {
    question: 'Will this fix clipped recordings?',
    answer:
      'It prevents new clipping but cannot repair distortion from previously clipped audio. Reduce boost if you hear artifacts.',
  },
];

const breadcrumbItems = [
  { name: 'Home', url: '/' },
  { name: 'Boost Volume', url: pageUrl },
];

const seoParagraphs = [
  'Volume boosting is perfect for TikTok recaps, PR sound bites, or internal documentation where you need to grab attention fast. Audio Booster removes the guesswork by showing visual feedback and ensuring peaks behave.',
  'Because each page is statically rendered with FAQ, breadcrumb, and software schema, it ranks well for English and French keywords like “volume booster online”, “faire un audio plus fort”, and “phone recording too quiet”.',
  'Reserved ad slots keep AdSense revenue flowing without layout shifts, while prefetch hints load ffmpeg.wasm ahead of time for near-instant processing after the first interaction.',
];

export default function BoostVolumePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumb items={breadcrumbItems} />
        <ToolSchemaScript
          breadcrumbs={breadcrumbItems}
          faqs={boostVolumeFAQs}
          toolName="Online Volume Booster"
          description="Increase audio loudness up to +20 dB with limiter protection, waveform preview, and instant export."
          pageUrl={`${pageUrl}/`}
          howToSteps={howToSteps.map((step, index) => ({
            name: `Step ${index + 1}: ${step.title}`,
            text: step.description,
          }))}
        />

        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Boost Volume Online – Make Any Audio Louder
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Push quiet clips to platform-ready loudness backed by a limiter, waveform preview, and bilingual UX.
          </p>
        </header>

        <AdsenseBlock slotId='7777777777' className="mb-12" />

        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <BoostVolumeTool />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Feature breakdown</h2>
          <ToolFeatureTable rows={featureRows} />
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to boost volume</h2>
          <div className="bg-white rounded-2xl shadow p-8 space-y-6">
            {howToSteps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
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

        <AdsenseBlock slotId='8888888888' className="mb-16" />

        <ToolSafetySection paragraphs={safetyParagraphs} />
        <ToolWhySection cards={whyCards} />

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">SEO text: hit maximum loudness responsibly</h2>
          <div className="bg-white rounded-2xl p-8 shadow space-y-4 text-gray-700 leading-relaxed">
            {seoParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <FAQ items={boostVolumeFAQs} className="mb-16" includeSchema={false} />
        <InternalLinks currentTool={pageUrl} className="mb-16" />
      </div>
    </main>
  );
}
