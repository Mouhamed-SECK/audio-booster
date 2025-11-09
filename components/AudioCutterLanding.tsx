'use client';

import Breadcrumb from '@/components/Breadcrumb';
import AdsenseBlock from '@/components/AdsenseBlock';
import FAQ from '@/components/FAQ';
import InternalLinks from '@/components/InternalLinks';
import AudioCutterTool from '@/components/AudioCutterTool';
import { FAQItem } from '@/lib/seo-schemas';
import { useI18n } from '@/components/I18nProvider';

const cutterFAQs: Record<'fr' | 'en', FAQItem[]> = {
  fr: [
    {
      question: 'Comment fonctionne cet Audio Cutter ?',
      answer:
        'Téléversez votre fichier, sélectionnez début/fin puis exportez instantanément. Tout reste dans votre navigateur.',
    },
    {
      question: 'Quels formats sont pris en charge ?',
      answer: 'MP3, WAV et M4A pour l’import comme pour l’export. Vous pouvez changer de format au téléchargement.',
    },
    {
      question: 'Mon fichier est-il envoyé sur un serveur ?',
      answer: 'Non. FFmpeg.wasm traite le tout localement. Vos fichiers restent privés et ne quittent pas l’appareil.',
    },
    {
      question: 'Puis-je conserver plusieurs segments ?',
      answer: 'Oui, découpez un segment, téléchargez-le puis repositionnez vos repères pour un nouvel export.',
    },
    {
      question: 'Y a-t-il une limite de durée ?',
      answer: '50 Mo recommandés sur mobile, 200 Mo sur desktop pour garder une expérience fluide.',
    },
    {
      question: 'Quels usages sont possibles ?',
      answer: 'Podcasts, interviews, réseaux sociaux, jingles, samples… Idéal pour obtenir un extrait propre rapidement.',
    },
  ],
  en: [
    {
      question: 'How does this audio cutter work?',
      answer:
        'Upload your file, set the in/out markers, then export instantly. Everything runs directly in your browser.',
    },
    {
      question: 'Which formats are supported?',
      answer: 'MP3, WAV, and M4A for both input and export – mix and match as needed.',
    },
    {
      question: 'Do you upload my files anywhere?',
      answer: 'No. FFmpeg.wasm processes everything locally so your audio never leaves your device.',
    },
    {
      question: 'Can I keep multiple clips?',
      answer: 'Absolutely. Cut one segment, download it, then adjust your markers for the next clip.',
    },
    {
      question: 'Any file size limit?',
      answer: '50 MB on mobile, 200 MB on desktop for optimal performance.',
    },
    {
      question: 'What can I use it for?',
      answer: 'Podcasts, interviews, Reels, TikToks, DJ sets, jingles—any time you need a clean snippet fast.',
    },
  ],
};

const useCases = [
  {
    titleFr: 'Podcasts et interviews',
    titleEn: 'Podcasts & interviews',
    descriptionFr: 'Extrayez un moment clé pour les réseaux sociaux ou retirez une partie hors sujet.',
    descriptionEn: 'Extract shareable highlights or remove off-topic sections in seconds.',
  },
  {
    titleFr: 'Réseaux sociaux',
    titleEn: 'Social media',
    descriptionFr: 'Créez des extraits courts pour TikTok, Instagram ou YouTube Shorts.',
    descriptionEn: 'Create short clips tailored for TikTok, Instagram, or Shorts.',
  },
  {
    titleFr: 'Musique & DJ sets',
    titleEn: 'Music & DJ sets',
    descriptionFr: 'Préparez un sample, un drop ou une intro propre en quelques glissements.',
    descriptionEn: 'Prep a sample, drop, or intro for your set in a few drags.',
  },
  {
    titleFr: 'Support client',
    titleEn: 'Customer support',
    descriptionFr: 'Découpez un message vocal pour isoler un témoignage ou une preuve audio.',
    descriptionEn: 'Isolate the exact voicemail snippet you need for evidence.',
  },
];

const featureCards = [
  {
    titleFr: 'Montage ultra rapide',
    titleEn: 'Ultra-fast editing',
    bodyFr: 'Téléversez, coupez, écoutez, exportez : tout tient sur un seul écran.',
    bodyEn: 'Upload, cut, preview, export—all on one screen.',
  },
  {
    titleFr: 'Waveform premium',
    titleEn: 'Premium waveform',
    bodyFr: 'Visualisez pics & silences pour placer vos marqueurs au pixel près.',
    bodyEn: 'See peaks and silences to drop markers with confidence.',
  },
  {
    titleFr: 'Traitement local',
    titleEn: 'Local processing',
    bodyFr: 'Vos fichiers restent privés : tout se passe dans votre navigateur.',
    bodyEn: 'Your files stay private—everything runs in-browser.',
  },
];

export default function AudioCutterLanding() {
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const breadcrumbItems = [
    { name: isFr ? 'Accueil' : 'Home', url: '/' },
    { name: 'Audio Cutter', url: '/audio-cutter' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Breadcrumb items={breadcrumbItems} />

      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {isFr ? 'Audio Cutter en ligne ultra précis' : 'Ultra-precise online audio cutter'}
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          {isFr
            ? 'Définissez le début et la fin au dixième de seconde, visualisez la waveform et exportez instantanément. Parfait pour les créateurs pressés.'
            : 'Set start and end points to the tenth of a second, preview the waveform, and export instantly. Perfect for fast-moving creators.'}
        </p>
      </header>

      <AdsenseBlock slotId="1212121212" className="mb-12" />

      <section className="surface-section mb-12">
        <AudioCutterTool />
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          {isFr ? 'Pourquoi utiliser cet Audio Cutter ?' : 'Why use this Audio Cutter?'}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {useCases.map((item) => (
            <div key={item.titleEn} className="surface-section lift">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {isFr ? item.titleFr : item.titleEn}
              </h3>
              <p className="text-gray-600">{isFr ? item.descriptionFr : item.descriptionEn}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 grid gap-6 md:grid-cols-3">
        {featureCards.map((item) => (
          <div
            key={item.titleEn}
            className="p-6 border border-[rgba(0,0,0,0.06)] dark:border-white/10 rounded-2xl bg-white shadow-soft dark:bg-white/5"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2 dark:text-white">
              {isFr ? item.titleFr : item.titleEn}
            </h3>
            <p className="text-gray-600 text-sm dark:text-muted">{isFr ? item.bodyFr : item.bodyEn}</p>
          </div>
        ))}
      </section>

      <FAQ items={cutterFAQs[lang]} className="mb-12" includeSchema={false} />
      <InternalLinks currentTool="/audio-cutter" className="mb-12" />
    </div>
  );
}
