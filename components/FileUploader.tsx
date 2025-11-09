'use client';

import { useCallback, useState } from 'react';
import { validateAudioFile, formatFileSize, getAudioMetadata } from '@/lib/audio-utils';
import { useI18n } from './I18nProvider';

export interface UploadedFile {
  file: File;
  name: string;
  size: number;
  formattedSize: string;
  duration?: number;
  formattedDuration?: string;
  sampleRate?: number;
  channels?: number;
}

interface FileUploaderProps {
  onFileSelected: (uploadedFile: UploadedFile) => void;
  accept?: string;
  maxSize?: number;
}

export default function FileUploader({
  onFileSelected,
  accept = '.mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/mp4',
}: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const processFile = useCallback(
    async (file: File) => {
      setError(null);
      setIsProcessing(true);

      // Validate file
      const validation = validateAudioFile(file);
      if (!validation.valid) {
        setError(validation.error || 'Invalid file');
        setIsProcessing(false);
        return;
      }

      try {
        // Get audio metadata
        const metadata = await getAudioMetadata(file);

        const uploadedFile: UploadedFile = {
          file,
          name: file.name,
          size: file.size,
          formattedSize: formatFileSize(file.size),
          duration: metadata.duration,
          formattedDuration: metadata.formattedDuration,
          sampleRate: metadata.sampleRate,
          channels: metadata.numberOfChannels,
        };

        onFileSelected(uploadedFile);
      } catch (err) {
        setError('Failed to read audio file. Please make sure it\'s a valid audio file.');
      } finally {
        setIsProcessing(false);
      }
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        processFile(files[0]);
      }
    },
    [processFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        processFile(files[0]);
      }
    },
    [processFile]
  );

  return (
    <div className="w-full">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          relative border-2 border-dashed rounded-lg p-12 text-center transition-colors
          ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
          ${isProcessing ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
        `}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isProcessing}
        />

        <div className="space-y-4">
          <div className="flex justify-center">
            <svg
              className="w-16 h-16 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
              />
            </svg>
          </div>

          <div>
            <p className="text-lg font-medium text-gray-700">
              {isProcessing
                ? isFr
                  ? 'Analyse du fichier...'
                  : 'Reading file...'
                : isFr
                ? 'Déposez votre fichier audio ici'
                : 'Drop your audio file here'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {isFr ? 'ou cliquez pour parcourir' : 'or click to browse'}
            </p>
          </div>

          <p className="text-xs text-gray-400">
            {isFr
              ? 'Formats pris en charge : MP3, WAV, M4A • Taille max : 50-200 Mo'
              : 'Supported formats: MP3, WAV, M4A • Max size: 50-200MB'}
          </p>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  );
}
