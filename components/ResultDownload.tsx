'use client';

import { useState } from 'react';
import { formatFileSize } from '@/lib/audio-utils';
import { useI18n } from './I18nProvider';

export type OutputFormat = 'mp3' | 'wav' | 'm4a';

interface ResultDownloadProps {
  audioData: Uint8Array;
  originalFileName: string;
  onReset?: () => void;
  suggestedName?: string;
}

export default function ResultDownload({
  audioData,
  originalFileName,
  onReset,
  suggestedName,
}: ResultDownloadProps) {
  const [selectedFormat, setSelectedFormat] = useState<OutputFormat>('mp3');
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const getFileExtension = () => {
    switch (selectedFormat) {
      case 'mp3':
        return 'mp3';
      case 'wav':
        return 'wav';
      case 'm4a':
        return 'm4a';
      default:
        return 'mp3';
    }
  };

  const getMimeType = () => {
    switch (selectedFormat) {
      case 'mp3':
        return 'audio/mpeg';
      case 'wav':
        return 'audio/wav';
      case 'm4a':
        return 'audio/mp4';
      default:
        return 'audio/mpeg';
    }
  };

  const handleDownload = () => {
    // Create blob from audio data
    const blob = new Blob([audioData as BlobPart], { type: getMimeType() });
    const url = URL.createObjectURL(blob);

    // Create download link
    const link = document.createElement('a');
    link.href = url;

    // Generate filename
    const baseName = (suggestedName || originalFileName).replace(/\.[^/.]+$/, '');
    const extension = getFileExtension();
    link.download = `${baseName}_processed.${extension}`;

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Cleanup
    URL.revokeObjectURL(url);
  };

  const fileSize = formatFileSize(audioData.byteLength);

  return (
    <div className="bg-white border rounded-lg p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {isFr ? 'Traitement terminé !' : 'Processing complete!'}
          </h3>
          <p className="text-sm text-gray-500">
            {isFr ? 'Votre fichier est prêt à être téléchargé.' : 'Your audio file is ready to download.'}
          </p>
        </div>
      </div>

      {/* Format Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          {isFr ? 'Format de sortie' : 'Output format'}
        </label>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setSelectedFormat('mp3')}
            className={`
              py-3 px-4 rounded-lg border-2 font-medium transition-colors
              ${
                selectedFormat === 'mp3'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }
            `}
          >
            MP3
          </button>
          <button
            onClick={() => setSelectedFormat('wav')}
            className={`
              py-3 px-4 rounded-lg border-2 font-medium transition-colors
              ${
                selectedFormat === 'wav'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }
            `}
          >
            WAV
          </button>
          <button
            onClick={() => setSelectedFormat('m4a')}
            className={`
              py-3 px-4 rounded-lg border-2 font-medium transition-colors
              ${
                selectedFormat === 'm4a'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }
            `}
          >
            M4A
          </button>
        </div>
      </div>

      {/* File Info */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">{isFr ? 'Taille du fichier :' : 'File size:'}</span>
          <span className="font-medium text-gray-800">{fileSize}</span>
        </div>
      </div>

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="w-full py-3 px-6 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        {isFr ? 'Télécharger' : 'Download'} {selectedFormat.toUpperCase()}
      </button>

      {/* Process Another Button */}
      {onReset && (
        <button
          onClick={onReset}
          className="w-full py-3 px-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
        >
          {isFr ? 'Traiter un autre fichier' : 'Process another file'}
        </button>
      )}
    </div>
  );
}
