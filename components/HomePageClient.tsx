'use client';

import Link from 'next/link';
import FAQ from '@/components/FAQ';
import AdsenseBlock from '@/components/AdsenseBlock';
import { FAQItem } from '@/lib/seo-schemas';
import { motion } from 'framer-motion';
import { BadgeCheck, ShieldCheck, Sparkles, AudioLines, Zap, Scissors, ArrowUpRight } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

const toolCards = [
  {
    title: 'Trim Silence',
    descriptionFr: 'Supprimez instantanément les silences inutiles pour un rendu propre.',
    descriptionEn: 'Instantly remove unwanted gaps for a clean result.',
    href: '/trim-silence',
    icon: AudioLines,
    badge: 'free',
  },
  {
    title: 'Audio Cutter',
    descriptionFr: 'Sélectionnez un segment précis grâce à la waveform timeline premium.',
    descriptionEn: 'Select a precise segment with the premium waveform timeline.',
    href: '/audio-cutter',
    icon: Scissors,
    badge: 'free',
  },
  {
    title: 'Amplify Audio',
    descriptionFr: 'Augmentez ou réduisez le volume avec un contrôle au dixième de dB.',
    descriptionEn: 'Boost or reduce volume with tenth-of-a-dB precision.',
    href: '/amplify-audio',
    icon: Zap,
    badge: 'free',
  },
  {
    title: 'Normalize Audio',
    descriptionFr: 'Uniformisez vos pistes à -16 LUFS pour un rendu pro et constant.',
    descriptionEn: 'Normalize to -16 LUFS for a steady, pro-grade loudness.',
    href: '/normalize-audio',
    icon: BadgeCheck,
    badge: 'free',
  },
  {
    title: 'Boost Volume',
    descriptionFr: 'Maximisez la loudness sans saturation grâce à notre limiteur intégré.',
    descriptionEn: 'Maximize loudness without clipping via the built-in limiter.',
    href: '/boost-volume',
    icon: Sparkles,
    badge: 'free',
  },
  {
    title: 'Remove Noise',
    descriptionFr: 'Nettoyez votre audio (hiss, hum, AC) avec un simple slider.',
    descriptionEn: 'Clean hiss, hum, or AC noise with a single slider.',
    href: '/remove-background-noise',
    icon: ShieldCheck,
    badge: 'free',
  },
];

const whyCards = [
  {
    titleFr: '100% privé',
    titleEn: '100% Private',
    bodyFr: 'Tout est calculé localement avec FFmpeg.wasm. Vos fichiers restent sur votre machine.',
    bodyEn: 'Everything is processed locally with FFmpeg.wasm. Your files never leave your device.',
    icon: ShieldCheck,
  },
  {
    titleFr: 'Ultra rapide',
    titleEn: 'Lightning Fast',
    bodyFr: 'Aucun upload, aucun temps mort. Les opérations prennent quelques secondes.',
    bodyEn: 'No uploads or waiting. Most operations finish in seconds.',
    icon: Zap,
  },
  {
    titleFr: 'Toujours gratuit',
    titleEn: 'Always Free',
    bodyFr: 'Pas d’abonnement, pas de watermark. Tous les outils sont accessibles librement.',
    bodyEn: 'No subscription, no watermark. Every tool stays free forever.',
    icon: BadgeCheck,
  },
];

const howSteps = [
  {
    titleFr: '1. Importez votre audio',
    titleEn: '1. Upload your audio',
    textFr: 'Glissez un MP3, WAV ou M4A. Jusqu’à 200 Mo sur desktop.',
    textEn: 'Drop any MP3, WAV, or M4A. Up to 200 MB on desktop.',
  },
  {
    titleFr: '2. Ajustez & visualisez',
    titleEn: '2. Adjust & visualize',
    textFr: 'Sliders modernisés, waveform timeline, badges temps réel.',
    textEn: 'Modern sliders, waveform timeline, and live badges.',
  },
  {
    titleFr: '3. Exportez instantanément',
    titleEn: '3. Export instantly',
    textFr: 'Traitement local, téléchargements immédiats, formats multiples.',
    textEn: 'Local processing, instant downloads, multiple formats.',
  },
];

export default function HomePageClient() {
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const heroCopy = {
    title: isFr ? 'La suite audio la plus rapide de 2025' : 'The fastest audio suite of 2025',
    description: isFr
      ? 'Traitement 100% local, waveform en direct, interface glassmorphism premium. Trim, cut, boost et nettoyez vos pistes sans quitter le navigateur.'
      : '100% local processing, live waveform and a premium glass UI. Trim, cut, boost, and clean audio without leaving the browser.',
    badge: isFr ? 'Nouvel Audio Cutter en bêta' : 'New Audio Cutter beta',
    primaryCta: isFr ? 'Voir la liste des outils' : 'Browse the tools',
    secondaryCta: isFr ? 'Essayer Trim Silence' : 'Try Trim Silence',
    primaryHref: '#tools-list',
    secondaryHref: '/trim-silence',
  };

  const faqContent: Record<'fr' | 'en', FAQItem[]> = {
    fr: [
      {
        question: 'Les outils sont-ils vraiment gratuits ?',
        answer: 'Oui, 100% gratuits. Aucun abonnement ni limite cachée. Vous pouvez enchaîner les traitements.',
      },
      {
        question: 'Mes fichiers quittent-ils mon appareil ?',
        answer: 'Jamais. Tout est calculé en local dans votre navigateur. Aucun upload vers nos serveurs.',
      },
      {
        question: 'Quels formats sont acceptés ?',
        answer: 'MP3, WAV et M4A. Vous pouvez importer dans un format et exporter dans un autre.',
      },
      {
        question: 'Y a-t-il une limite de taille ?',
        answer: '50 Mo sur mobile, 200 Mo sur desktop pour garder des performances fluides.',
      },
      {
        question: 'Dois-je installer un logiciel ?',
        answer: 'Non. Un simple navigateur moderne suffit (Chrome, Firefox, Edge, Safari).',
      },
      {
        question: 'Combien de temps dure un traitement ?',
        answer: 'La plupart des fichiers sont traités en moins d’une minute. Les opérations lourdes peuvent prendre 2 à 3 minutes.',
      },
    ],
    en: [
      {
        question: 'Are these tools really free to use?',
        answer: 'Yes. No plan, no watermark, no limits. Process as many files as you need.',
      },
      {
        question: 'Do you upload my audio anywhere?',
        answer: 'Never. Everything runs in your browser via FFmpeg.wasm so files stay on your device.',
      },
      {
        question: 'Which formats are supported?',
        answer: 'MP3, WAV, and M4A. Import and export in any of those formats.',
      },
      {
        question: 'Is there a file-size limit?',
        answer: '50 MB on mobile, 200 MB on desktop for smooth performance.',
      },
      {
        question: 'Do I need to install software?',
        answer: 'No. Any modern browser works—Chrome, Firefox, Edge, Safari.',
      },
      {
        question: 'How long does processing take?',
        answer: 'Most files finish in under a minute. Heavy noise removal may take 2–3 minutes.',
      },
    ],
  };

  return (
    <>
      <section className="px-4 md:px-8 pb-16">
        <div className="max-w-6xl mx-auto hero-pane">
          <div className="hero-wave" />
          <div className="relative z-10 grid gap-12 lg:grid-cols-[3fr_2fr] items-center">
            <div>
              <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="badge-chip mb-6 inline-flex items-center gap-2">
                <AudioLines className="h-4 w-4" /> {heroCopy.badge}
              </motion.span>
              <motion.h1
                className="text-4xl md:text-6xl font-bold text-softBlack dark:text-white mb-6"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {heroCopy.title}
              </motion.h1>
              <motion.p
                className="text-lg md:text-xl text-muted max-w-2xl"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                {heroCopy.description}
              </motion.p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link href={heroCopy.primaryHref} className="btn-primary inline-flex items-center gap-2">
                  <AudioLines className="h-4 w-4" /> {heroCopy.primaryCta}
                </Link>
                <Link href={heroCopy.secondaryHref} className="btn-secondary inline-flex items-center gap-2">
                  <Scissors className="h-4 w-4" /> {heroCopy.secondaryCta}
                </Link>
              </div>
            </div>
            <motion.div
              className="relative rounded-[28px] border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-3xl p-6 shadow-glow"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm text-muted mb-4">Waveform live preview</p>
              <div className="h-36 rounded-3xl bg-gradient-to-r from-white/70 to-white/10 dark:from-white/10 dark:to-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/waveform-bg.svg')] bg-cover bg-center opacity-60 animate-pulseWave" />
              </div>
              <div className="flex justify-between text-xs text-muted mt-4">
                <span>00:00</span>
                <span>03:45</span>
              </div>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm font-medium">
                  <span>Coupe intelligente</span>
                  <span className="text-primary">92%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/50 dark:bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: '92%' }} />
                </div>
                <div className="animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/5 rounded-full h-2" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <AdsenseBlock slotId="1234567890" />
      </section>

      <section id="tools-list" className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {isFr ? 'Vos outils audio favoris' : 'Your favorite audio tools'}
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            {isFr
              ? 'Cartes glassmorphism, badges live, hover premium. Choisissez l’outil qui correspond à votre besoin.'
              : 'Glassmorphic cards, live badges, premium hovers. Pick the tool that fits your workflow.'}
          </p>
          <p className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">
            {isFr ? 'Ouvrez un outil interactif' : 'Open an interactive tool'}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {toolCards.map((card) => (
            <motion.div key={card.href} whileHover={{ y: -4, scale: 1.01 }} transition={{ duration: 0.2 }}>
              <Link
                href={card.href}
                className="block card hover:shadow-glow hover:border-primary/30 transition-all duration-200 relative"
              >
                <span className="absolute top-4 right-4 text-[10px] uppercase tracking-widest bg-mint/10 text-primary rounded-full px-3 py-1 border border-mint/40">
                  {isFr ? 'Gratuit' : 'Free'}
                </span>
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <span className="text-xs font-semibold text-primary">{isFr ? 'Ouvrir' : 'Open'}</span>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-full bg-mint/20 text-primary border border-mint/50 flex items-center justify-center shadow-soft"
                    aria-hidden
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center mb-4 shadow-glow/20">
                  <card.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-softBlack dark:text-white mb-2">{card.title}</h3>
                <p className="text-sm text-muted">{isFr ? card.descriptionFr : card.descriptionEn}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <AdsenseBlock slotId="2222222222" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          {isFr ? 'Comment ça marche' : 'How it works'}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {howSteps.map((step) => (
            <motion.div
              key={step.titleFr}
              className="surface-section lift"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                {isFr ? step.titleFr : step.titleEn}
              </span>
              <p className="text-muted mt-3 text-sm">{isFr ? step.textFr : step.textEn}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {isFr ? 'Questions fréquentes' : 'Frequently Asked Questions'}
        </h2>
        <FAQ items={faqContent[lang]} />
      </section>
    </>
  );
}
