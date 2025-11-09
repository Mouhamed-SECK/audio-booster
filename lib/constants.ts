/**
 * Global constants for site metadata, monetization, and asset paths.
 */

export const SITE_NAME = 'Audio Booster';
export const SITE_URL = 'https://audio-booster.vercel.app';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/waveform-bg.svg`;

export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? 'ca-pub-4876543210987654';

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

export const FFMPEG_PUBLIC_PATH = '/ffmpeg';
