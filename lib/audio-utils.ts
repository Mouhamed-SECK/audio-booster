/**
 * Audio Processing Utilities
 * Web Audio API helpers for analyzing and processing audio files
 */

export interface SilenceRegion {
  start: number;
  end: number;
  duration: number;
}

export interface VolumeAnalysis {
  peak: number;
  rms: number;
  peakDb: number;
  rmsDb: number;
}

export interface FileValidation {
  valid: boolean;
  error?: string;
  size?: number;
  format?: string;
}

const SUPPORTED_FORMATS = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/x-wav', 'audio/mp4', 'audio/x-m4a'];

/**
 * Detect device type for file size limits
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Get maximum file size based on device
 */
export function getMaxFileSize(): number {
  const MB = 1024 * 1024;
  return isMobileDevice() ? 50 * MB : 200 * MB;
}

/**
 * Validate audio file format and size
 */
export function validateAudioFile(file: File): FileValidation {
  // Check format
  if (!SUPPORTED_FORMATS.includes(file.type)) {
    return {
      valid: false,
      error: `Unsupported format. Please use MP3, WAV, or M4A files.`,
    };
  }

  // Check size
  const maxSize = getMaxFileSize();
  if (file.size > maxSize) {
    const maxMB = Math.floor(maxSize / (1024 * 1024));
    return {
      valid: false,
      error: `File too large. Maximum size is ${maxMB}MB on ${isMobileDevice() ? 'mobile' : 'desktop'} devices.`,
    };
  }

  return {
    valid: true,
    size: file.size,
    format: file.type,
  };
}

/**
 * Format duration in seconds to MM:SS or HH:MM:SS
 */
export function formatDuration(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '0:00';

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format file size in human-readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Decode audio file to AudioBuffer using Web Audio API
 */
export async function decodeAudioFile(file: File): Promise<AudioBuffer> {
  const arrayBuffer = await file.arrayBuffer();
  const audioContext = new AudioContext();

  try {
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    return audioBuffer;
  } catch (error) {
    throw new Error('Failed to decode audio file. The file may be corrupted or in an unsupported format.');
  } finally {
    await audioContext.close();
  }
}

/**
 * Detect silent regions in audio buffer
 * @param audioBuffer - The audio buffer to analyze
 * @param thresholdDb - Silence threshold in decibels (e.g., -50)
 * @param minDuration - Minimum silence duration in seconds to detect
 */
export function detectSilence(
  audioBuffer: AudioBuffer,
  thresholdDb: number = -50,
  minDuration: number = 0.5
): SilenceRegion[] {
  const channelData = audioBuffer.getChannelData(0); // Use first channel
  const sampleRate = audioBuffer.sampleRate;
  const threshold = Math.pow(10, thresholdDb / 20); // Convert dB to linear

  const silenceRegions: SilenceRegion[] = [];
  let silenceStart: number | null = null;

  for (let i = 0; i < channelData.length; i++) {
    const sample = Math.abs(channelData[i]);
    const isSilent = sample < threshold;

    if (isSilent && silenceStart === null) {
      // Start of silence
      silenceStart = i / sampleRate;
    } else if (!isSilent && silenceStart !== null) {
      // End of silence
      const silenceEnd = i / sampleRate;
      const duration = silenceEnd - silenceStart;

      if (duration >= minDuration) {
        silenceRegions.push({
          start: silenceStart,
          end: silenceEnd,
          duration: duration,
        });
      }

      silenceStart = null;
    }
  }

  // Handle case where audio ends with silence
  if (silenceStart !== null) {
    const silenceEnd = channelData.length / sampleRate;
    const duration = silenceEnd - silenceStart;

    if (duration >= minDuration) {
      silenceRegions.push({
        start: silenceStart,
        end: silenceEnd,
        duration: duration,
      });
    }
  }

  return silenceRegions;
}

/**
 * Measure peak and RMS volume of audio buffer
 */
export function measurePeakVolume(audioBuffer: AudioBuffer): VolumeAnalysis {
  let peak = 0;
  let sumSquares = 0;
  let sampleCount = 0;

  // Analyze all channels
  for (let channel = 0; channel < audioBuffer.numberOfChannels; channel++) {
    const channelData = audioBuffer.getChannelData(channel);

    for (let i = 0; i < channelData.length; i++) {
      const sample = Math.abs(channelData[i]);
      peak = Math.max(peak, sample);
      sumSquares += sample * sample;
      sampleCount++;
    }
  }

  const rms = Math.sqrt(sumSquares / sampleCount);

  // Convert to decibels
  const peakDb = peak > 0 ? 20 * Math.log10(peak) : -Infinity;
  const rmsDb = rms > 0 ? 20 * Math.log10(rms) : -Infinity;

  return {
    peak,
    rms,
    peakDb: Math.round(peakDb * 100) / 100,
    rmsDb: Math.round(rmsDb * 100) / 100,
  };
}

/**
 * Calculate total silence duration in audio
 */
export function getTotalSilenceDuration(silenceRegions: SilenceRegion[]): number {
  return silenceRegions.reduce((total, region) => total + region.duration, 0);
}

/**
 * Get audio file metadata
 */
export async function getAudioMetadata(file: File) {
  try {
    const audioBuffer = await decodeAudioFile(file);
    const volumeAnalysis = measurePeakVolume(audioBuffer);

    return {
      duration: audioBuffer.duration,
      sampleRate: audioBuffer.sampleRate,
      numberOfChannels: audioBuffer.numberOfChannels,
      peakVolume: volumeAnalysis.peakDb,
      rmsVolume: volumeAnalysis.rmsDb,
      formattedDuration: formatDuration(audioBuffer.duration),
    };
  } catch (error) {
    throw new Error('Failed to read audio metadata');
  }
}
