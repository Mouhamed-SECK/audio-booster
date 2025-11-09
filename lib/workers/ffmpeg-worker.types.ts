export type AudioOperation =
  | 'trimSilence'
  | 'amplify'
  | 'normalize'
  | 'boostVolume'
  | 'removeNoise'
  | 'convert'
  | 'cut';

export interface ProcessOptions {
  silenceThreshold?: number;
  silenceDuration?: number;
  gain?: number;
  targetLevel?: number;
  noiseReduction?: number;
  startTime?: number;
  endTime?: number;
}

export interface ProcessPayload {
  file: File;
  operation: AudioOperation;
  options?: ProcessOptions;
  outputFormat?: 'mp3' | 'wav' | 'm4a';
}

export interface WorkerMessage {
  jobId?: string;
  type: 'load' | 'process';
  payload?: ProcessPayload;
}

export interface WorkerResponse {
  jobId?: string;
  type: 'loaded' | 'progress' | 'complete' | 'error';
  data?: Uint8Array;
  progress?: number;
  error?: string;
}
