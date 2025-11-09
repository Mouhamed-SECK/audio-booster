/**
 * FFmpeg Web Worker
 * Handles audio processing in a background thread to keep UI responsive
 */

import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { getFFmpegAssetURL, getFFmpegBaseURL } from '@/lib/ffmpeg-assets';
import type {
  ProcessPayload,
  ProcessOptions,
  WorkerMessage,
  WorkerResponse,
} from '@/lib/workers/ffmpeg-worker.types';

let ffmpeg: FFmpeg | null = null;
let currentJobId: string | null = null;

/**
 * Initialize FFmpeg instance
 */
async function initFFmpeg(): Promise<void> {
  if (ffmpeg && ffmpeg.loaded) {
    console.log('[FFmpeg Worker]: Already loaded');
    return;
  }

  console.log('[FFmpeg Worker]: Starting initialization...');
  ffmpeg = new FFmpeg();

  // Set up progress reporting
  ffmpeg.on('progress', ({ progress }) => {
    if (!currentJobId) return;
    const response: WorkerResponse = {
      type: 'progress',
      jobId: currentJobId,
      progress,
    };
    self.postMessage(response);
  });

  // Set up logging
  ffmpeg.on('log', ({ message }) => {
    console.log('[FFmpeg Worker]:', message);
  });

  try {
    // Load FFmpeg core from bundled static files
    const baseURL = getFFmpegBaseURL();

    console.log('[FFmpeg Worker]: Loading from local files at', baseURL);

    const coreURL = getFFmpegAssetURL('ffmpeg-core.js');
    const wasmURL = getFFmpegAssetURL('ffmpeg-core.wasm');

    await ffmpeg.load({
      coreURL,
      wasmURL,
    });

    console.log('[FFmpeg Worker]: FFmpeg loaded successfully!');
  } catch (error) {
    console.error('[FFmpeg Worker]: Failed to load FFmpeg:', error);
    throw error;
  }
}

/**
 * Build FFmpeg command based on operation and options
 */
function buildCommand(
  operation: string,
  inputName: string,
  outputName: string,
  options?: ProcessOptions
): string[] {
  if (operation === 'cut') {
    const cmd: string[] = [];
    const startTime = Math.max(0, options?.startTime ?? 0);
    const endTime = options?.endTime;

    if (endTime !== undefined && endTime <= startTime) {
      throw new Error('End time must be greater than start time.');
    }

    if (startTime > 0) {
      cmd.push('-ss', startTime.toString());
    }

    if (endTime !== undefined) {
      cmd.push('-to', endTime.toString());
    }

    cmd.push('-i', inputName, '-c', 'copy', outputName);
    return cmd;
  }

  const cmd: string[] = ['-i', inputName];

  switch (operation) {
    case 'trimSilence': {
      const threshold = options?.silenceThreshold || -50;
      const duration = options?.silenceDuration || 0.5;

      cmd.push(
        '-af',
        `silenceremove=start_periods=1:start_duration=0:start_threshold=${threshold}dB:stop_periods=-1:stop_duration=${duration}:stop_threshold=${threshold}dB`
      );
      break;
    }

    case 'amplify': {
      const gain = options?.gain || 10;
      cmd.push('-af', `volume=${gain}dB`);
      break;
    }

    case 'normalize': {
      cmd.push('-af', 'loudnorm');
      break;
    }

    case 'boostVolume': {
      const gain = options?.gain || 15;
      // Use volume filter with limiter to prevent clipping
      cmd.push('-af', `volume=${gain}dB,alimiter=limit=0.95:attack=5:release=50`);
      break;
    }

    case 'removeNoise': {
      // Basic noise reduction using highpass and lowpass filters
      // For more advanced noise reduction, would need noise profile analysis
      cmd.push('-af', 'highpass=f=200,lowpass=f=3000');
      break;
    }

    case 'convert':
      // No filter, just format conversion
      break;

    default:
      throw new Error(`Unknown operation: ${operation}`);
  }

  cmd.push(outputName);
  return cmd;
}

/**
 * Get output file extension based on format
 */
function getOutputExtension(format: string = 'mp3'): string {
  switch (format) {
    case 'wav':
      return 'wav';
    case 'm4a':
      return 'm4a';
    case 'mp3':
    default:
      return 'mp3';
  }
}

/**
 * Process audio file
 */
async function processAudio(payload: ProcessPayload): Promise<Uint8Array> {
  if (!ffmpeg || !ffmpeg.loaded) {
    throw new Error('FFmpeg not loaded');
  }

  const { file, operation, options, outputFormat = 'mp3' } = payload;

  // Prepare file names
  const inputName = `input.${file.name.split('.').pop()}`;
  const outputExt = getOutputExtension(outputFormat);
  const outputName = `output.${outputExt}`;

  try {
    // Write input file to FFmpeg filesystem
    await ffmpeg.writeFile(inputName, await fetchFile(file));

    // Build and execute command
    const command = buildCommand(operation, inputName, outputName, options);
    await ffmpeg.exec(command);

    // Read output file
    const data = await ffmpeg.readFile(outputName);

    // Cleanup
    await ffmpeg.deleteFile(inputName);
    await ffmpeg.deleteFile(outputName);

    return data as Uint8Array;
  } catch (error) {
    // Cleanup on error
    try {
      await ffmpeg.deleteFile(inputName).catch(() => {});
      await ffmpeg.deleteFile(outputName).catch(() => {});
    } catch (cleanupError) {
      console.error('Cleanup error:', cleanupError);
    }

    throw error;
  }
}

/**
 * Worker message handler
 */
self.onmessage = async (event: MessageEvent<WorkerMessage>) => {
  const { type, payload, jobId } = event.data;

  if (!jobId) {
    console.error('[FFmpeg Worker]: Received message without jobId');
    return;
  }

  try {
    currentJobId = jobId;

    if (type === 'load') {
      await initFFmpeg();
      const response: WorkerResponse = { type: 'loaded', jobId };
      self.postMessage(response);
    } else if (type === 'process' && payload) {
      const data = await processAudio(payload);
      const response: WorkerResponse = {
        type: 'complete',
        jobId,
        data,
      };
      self.postMessage(response);
    }
  } catch (error) {
    const response: WorkerResponse = {
      type: 'error',
      jobId,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
    self.postMessage(response);
  } finally {
    if (currentJobId === jobId) {
      currentJobId = null;
    }
  }
};

// Export empty object to make TypeScript happy with worker modules
export {};
