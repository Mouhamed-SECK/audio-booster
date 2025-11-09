/**
 * Audio Processor
 * Thin client that communicates with the FFmpeg Web Worker.
 */

import type {
  AudioOperation,
  ProcessOptions,
  WorkerMessage,
  WorkerResponse,
} from '@/lib/workers/ffmpeg-worker.types';

type JobKind = 'load' | 'process';

interface JobHandler {
  kind: JobKind;
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
  onProgress?: (progress: number) => void;
}

let worker: Worker | null = null;
let jobCounter = 0;
let isLoaded = false;
let loadPromise: Promise<void> | null = null;
const jobs = new Map<string, JobHandler>();

function ensureWorker(): Worker {
  if (typeof window === 'undefined') {
    throw new Error('Audio processing is only available in the browser.');
  }

  if (!worker) {
    worker = new Worker(new URL('./workers/ffmpeg.worker.ts', import.meta.url), {
      type: 'module',
    });
    worker.addEventListener('message', handleWorkerMessage);
    worker.addEventListener('error', handleWorkerError);
  }

  return worker;
}

function handleWorkerMessage(event: MessageEvent<WorkerResponse>) {
  const { jobId, type, data, progress, error } = event.data;
  if (!jobId) {
    return;
  }

  const job = jobs.get(jobId);
  if (!job) {
    return;
  }

  switch (type) {
    case 'progress':
      if (typeof progress === 'number') {
        job.onProgress?.(progress);
      }
      return;

    case 'loaded':
      isLoaded = true;
      job.resolve(undefined);
      break;

    case 'complete':
      job.resolve((data ?? new Uint8Array()) as Uint8Array);
      break;

    case 'error':
    default:
      job.reject(new Error(error ?? 'FFmpeg worker error'));
      break;
  }

  jobs.delete(jobId);
}

function handleWorkerError(error: ErrorEvent) {
  jobs.forEach((job) => job.reject(error));
  jobs.clear();
  worker?.terminate();
  worker = null;
  isLoaded = false;
  loadPromise = null;
}

function enqueueJob<T>(kind: JobKind, message: Omit<WorkerMessage, 'jobId'>, onProgress?: (p: number) => void) {
  const workerInstance = ensureWorker();
  const jobId = `ffmpeg-job-${++jobCounter}`;

  const payload: WorkerMessage = {
    ...message,
    jobId,
  };

  const promise = new Promise<T>((resolve, reject) => {
    jobs.set(jobId, {
      kind,
      resolve: (value) => resolve(value as T),
      reject,
      onProgress,
    });
  });

  workerInstance.postMessage(payload);
  return promise;
}

export async function loadFFmpeg(onProgress?: (progress: number) => void): Promise<void> {
  if (isLoaded) {
    onProgress?.(1);
    return;
  }

  if (!loadPromise) {
    loadPromise = enqueueJob<void>('load', { type: 'load' }, onProgress)
      .catch((error) => {
        isLoaded = false;
        throw error;
      })
      .finally(() => {
        loadPromise = null;
      });
  }

  await loadPromise;
  onProgress?.(1);
}

export async function processAudio(
  file: File,
  operation: AudioOperation,
  options?: ProcessOptions,
  onProgress?: (progress: number) => void
): Promise<Uint8Array> {
  await loadFFmpeg();

  return enqueueJob<Uint8Array>(
    'process',
    {
      type: 'process',
      payload: {
        file,
        operation,
        options,
      },
    },
    onProgress
  );
}

export type { ProcessOptions } from '@/lib/workers/ffmpeg-worker.types';
