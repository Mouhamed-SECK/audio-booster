/**
 * FFmpeg Loader
 * Lazy loading and initialization of ffmpeg.wasm
 */

import { FFmpeg } from '@ffmpeg/ffmpeg';
import { getFFmpegAssetURL, getFFmpegBaseURL } from '@/lib/ffmpeg-assets';

let ffmpegInstance: FFmpeg | null = null;
let loadingPromise: Promise<FFmpeg> | null = null;

export interface FFmpegProgress {
  ratio: number;
  time?: number;
}

export type ProgressCallback = (progress: FFmpegProgress) => void;

/**
 * Load ffmpeg.wasm (lazy loading - only when needed)
 * Returns the same instance on subsequent calls
 */
export async function loadFFmpeg(onProgress?: ProgressCallback): Promise<FFmpeg> {
  // Return existing instance if already loaded
  if (ffmpegInstance && ffmpegInstance.loaded) {
    return ffmpegInstance;
  }

  // Return existing loading promise if currently loading
  if (loadingPromise) {
    return loadingPromise;
  }

  // Start new loading process
  loadingPromise = (async () => {
    try {
      const ffmpeg = new FFmpeg();

      // Set up progress logging
      if (onProgress) {
        ffmpeg.on('progress', ({ progress, time }) => {
          onProgress({ ratio: progress, time });
        });
      }

      // Optional: Set up logging for debugging
      ffmpeg.on('log', ({ message }) => {
        console.log('[FFmpeg]:', message);
      });

      // Load ffmpeg.wasm core files from bundled static assets
      const baseURL = getFFmpegBaseURL();
      console.log('[FFmpeg Loader]: Loading from local files at', baseURL);

      await ffmpeg.load({
        coreURL: getFFmpegAssetURL('ffmpeg-core.js'),
        wasmURL: getFFmpegAssetURL('ffmpeg-core.wasm'),
      });

      ffmpegInstance = ffmpeg;
      return ffmpeg;
    } catch (error) {
      loadingPromise = null; // Reset on error so retry is possible
      throw new Error(`Failed to load FFmpeg: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  })();

  return loadingPromise;
}

/**
 * Check if FFmpeg is currently loaded
 */
export function isFFmpegLoaded(): boolean {
  return ffmpegInstance !== null && ffmpegInstance.loaded;
}

/**
 * Get the current FFmpeg instance (if loaded)
 */
export function getFFmpegInstance(): FFmpeg | null {
  return ffmpegInstance;
}

/**
 * Terminate FFmpeg and cleanup
 */
export async function terminateFFmpeg(): Promise<void> {
  if (ffmpegInstance) {
    try {
      await ffmpegInstance.terminate();
    } catch (error) {
      console.error('Error terminating FFmpeg:', error);
    } finally {
      ffmpegInstance = null;
      loadingPromise = null;
    }
  }
}
