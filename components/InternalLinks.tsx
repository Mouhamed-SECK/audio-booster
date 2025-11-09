"use client";

import Link from 'next/link';
import { useI18n } from './I18nProvider';

interface RelatedTool {
  title: string;
  description: string;
  descriptionFr?: string;
  href: string;
  keywords: string;
}

interface InternalLinksProps {
  currentTool?: string;
  className?: string;
}

const ALL_TOOLS: RelatedTool[] = [
  {
    title: 'Trim Silence from Audio',
    description: 'Automatically remove silent parts from your audio files',
    descriptionFr: 'Supprimez automatiquement les silences inutiles',
    href: '/trim-silence',
    keywords: 'trim silence',
  },
  {
    title: 'Amplify Audio',
    description: 'Increase the volume of your audio files',
    descriptionFr: 'Augmentez le volume de vos fichiers audio',
    href: '/amplify-audio',
    keywords: 'amplify audio',
  },
  {
    title: 'Normalize Audio',
    description: 'Balance audio levels for consistent volume',
    descriptionFr: 'Équilibrez vos niveaux audio',
    href: '/normalize-audio',
    keywords: 'normalize audio',
  },
  {
    title: 'Boost Volume',
    description: 'Maximize audio volume without distortion',
    descriptionFr: 'Maximisez votre volume sans saturation',
    href: '/boost-volume',
    keywords: 'boost volume',
  },
  {
    title: 'Remove Background Noise',
    description: 'Clean up your audio by removing unwanted noise',
     descriptionFr: 'Nettoyez votre audio des bruits indésirables',
    href: '/remove-background-noise',
    keywords: 'remove background noise',
  },
  {
    title: 'Audio Cutter',
    description: 'Découpez des extraits précis en quelques secondes',
    descriptionFr: 'Découpez des extraits précis en quelques secondes',
    href: '/audio-cutter',
    keywords: 'audio cutter',
  },
];

export default function InternalLinks({ currentTool, className = '' }: InternalLinksProps) {
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const labels = {
    title: isFr ? 'Autres outils audio' : 'Related Audio Tools',
    subtitle: isFr ? 'Découvrez nos autres outils gratuits :' : 'Explore more free online audio tools:',
    cta: isFr ? 'Voir tous les outils' : 'View all audio tools',
    try: isFr ? 'Tester' : 'Try',
  };

  const relatedTools = ALL_TOOLS.filter((tool) => tool.href !== currentTool).slice(0, 3);

  return (
    <div className={`${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{labels.title}</h2>
      <p className="text-gray-600 dark:text-muted mb-6">{labels.subtitle}</p>

      <div className="grid gap-4 md:grid-cols-3">
        {relatedTools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="block p-5 border rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{tool.title}</h3>
            <p className="text-sm text-gray-600 dark:text-muted">
              {isFr && tool.descriptionFr ? tool.descriptionFr : tool.description}
            </p>
            <span className="inline-block mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium">
              {labels.try} {tool.keywords} →
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg transition-colors"
        >
          {labels.cta}
        </Link>
      </div>
    </div>
  );
}
