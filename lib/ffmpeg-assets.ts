const PUBLIC_FFMPEG_PATH = '/ffmpeg';

type LocationLike = {
  origin?: string;
};

type GlobalLike = {
  location?: LocationLike;
};

function sanitizeOrigin(origin?: string): string | null {
  if (!origin || origin === 'null') {
    return null;
  }
  return origin;
}

function resolveOrigin(): string | null {
  if (typeof globalThis !== 'undefined') {
    const scope = globalThis as GlobalLike;
    if (scope.location?.origin) {
      return sanitizeOrigin(scope.location.origin);
    }
  }

  if (typeof self !== 'undefined') {
    const scope = self as typeof globalThis & GlobalLike;
    if (scope.location?.origin) {
      return sanitizeOrigin(scope.location.origin);
    }
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    return sanitizeOrigin(window.location.origin);
  }

  return null;
}

export function getFFmpegBaseURL(): string {
  const origin = resolveOrigin();
  return origin ? `${origin}${PUBLIC_FFMPEG_PATH}` : PUBLIC_FFMPEG_PATH;
}

export function getFFmpegAssetURL(filename: string): string {
  const sanitized = filename.startsWith('/') ? filename.slice(1) : filename;
  return `${getFFmpegBaseURL()}/${sanitized}`;
}
