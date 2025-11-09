'use client';

import { useState } from 'react';
import { useI18n } from './I18nProvider';

export type ToolType = 'trimSilence' | 'amplify' | 'normalize' | 'boostVolume' | 'removeNoise';

export interface ProcessingOptions {
  // Trim silence options
  silenceThreshold?: number;
  silenceDuration?: number;

  // Amplify/boost options
  gain?: number;

  // Normalize options
  normalize?: boolean;
  targetLevel?: number;

  // Noise removal options
  noiseReduction?: number;
}

interface ProcessingControlsProps {
  toolType: ToolType;
  onProcess: (options: ProcessingOptions) => void;
  isProcessing?: boolean;
  progress?: number;
}

export default function ProcessingControls({
  toolType,
  onProcess,
  isProcessing = false,
  progress = 0,
}: ProcessingControlsProps) {
  // Default values
  const [silenceThreshold, setSilenceThreshold] = useState(-50);
  const [silenceDuration, setSilenceDuration] = useState(0.5);
  const [gain, setGain] = useState(10);
  const [normalize, setNormalize] = useState(true);
  const [targetLevel, setTargetLevel] = useState(-16);
  const [noiseReduction, setNoiseReduction] = useState(0.5);

  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const labels = {
    heading: isFr ? 'Options de traitement' : 'Processing Options',
    silenceThreshold: isFr ? 'Seuil de silence' : 'Silence threshold',
    silenceDuration: isFr ? 'Durée minimale' : 'Minimum duration',
    silenceHint: isFr ? 'Valeurs plus basses détectent plus de silence' : 'Lower values detect more silence',
    durationHint: isFr ? 'Durée minimale à couper' : 'Minimum silence length to remove',
    gain: isFr ? 'Gain' : 'Gain',
    normalize: isFr ? 'Activer la normalisation' : 'Enable normalization',
    targetLevel: isFr ? 'Niveau cible' : 'Target level',
    targetHint: isFr ? 'Niveau standard : -16 dB' : 'Standard loudness: -16 dB',
    boost: isFr ? 'Intensité du boost' : 'Boost amount',
    noise: isFr ? 'Réduction de bruit' : 'Noise reduction',
    noiseHint: isFr ? 'Valeurs élevées suppriment plus de bruit' : 'Higher values remove more noise',
    progressLabel: isFr ? 'Progression' : 'Processing',
    buttonProcessing: isFr ? 'Traitement en cours...' : 'Processing...',
    buttonReady: isFr ? 'Lancer le traitement' : 'Process audio',
  };

  const handleProcess = () => {
    const options: ProcessingOptions = {};

    switch (toolType) {
      case 'trimSilence':
        options.silenceThreshold = silenceThreshold;
        options.silenceDuration = silenceDuration;
        break;

      case 'amplify':
        options.gain = gain;
        break;

      case 'normalize':
        options.normalize = normalize;
        options.targetLevel = targetLevel;
        break;

      case 'boostVolume':
        options.gain = gain;
        break;

      case 'removeNoise':
        options.noiseReduction = noiseReduction;
        break;
    }

    onProcess(options);
  };

  return (
    <div className="bg-white border rounded-lg p-6 space-y-6">
      <h3 className="text-lg font-semibold text-gray-800">{labels.heading}</h3>

      {/* Trim Silence Controls */}
      {toolType === 'trimSilence' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {labels.silenceThreshold}: {silenceThreshold} dB
            </label>
            <input
              type="range"
              min="-60"
              max="-20"
              step="1"
              value={silenceThreshold}
              onChange={(e) => setSilenceThreshold(Number(e.target.value))}
              disabled={isProcessing}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-gray-500 mt-1">
              {labels.silenceHint}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {labels.silenceDuration}: {silenceDuration}s
            </label>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.1"
              value={silenceDuration}
              onChange={(e) => setSilenceDuration(Number(e.target.value))}
              disabled={isProcessing}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-gray-500 mt-1">
              {labels.durationHint}
            </p>
          </div>
        </div>
      )}

      {/* Amplify Controls */}
      {toolType === 'amplify' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {labels.gain}: {gain > 0 ? '+' : ''}{gain} dB
          </label>
          <input
            type="range"
            min="-20"
            max="20"
            step="1"
            value={gain}
            onChange={(e) => setGain(Number(e.target.value))}
            disabled={isProcessing}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-gray-500 mt-1">
            Positive values increase volume, negative values decrease
          </p>
        </div>
      )}

      {/* Normalize Controls */}
      {toolType === 'normalize' && (
        <div className="space-y-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="normalize"
              checked={normalize}
              onChange={(e) => setNormalize(e.target.checked)}
              disabled={isProcessing}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <label htmlFor="normalize" className="ml-2 text-sm font-medium text-gray-700">
              Enable Normalization
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {labels.targetLevel}: {targetLevel} dB
            </label>
            <input
              type="range"
              min="-24"
              max="-8"
              step="1"
              value={targetLevel}
              onChange={(e) => setTargetLevel(Number(e.target.value))}
              disabled={isProcessing || !normalize}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
            />
            <p className="text-xs text-gray-500 mt-1">
              {labels.targetHint}
            </p>
          </div>
        </div>
      )}

      {/* Boost Volume Controls */}
      {toolType === 'boostVolume' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {labels.boost}: +{gain} dB
          </label>
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            value={gain}
            onChange={(e) => setGain(Number(e.target.value))}
            disabled={isProcessing}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-gray-500 mt-1">
            Volume boost with automatic limiting to prevent distortion
          </p>
        </div>
      )}

      {/* Remove Noise Controls */}
      {toolType === 'removeNoise' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {labels.noise}: {Math.round(noiseReduction * 100)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={noiseReduction}
            onChange={(e) => setNoiseReduction(Number(e.target.value))}
            disabled={isProcessing}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-gray-500 mt-1">
            {labels.noiseHint}
          </p>
        </div>
      )}

      {/* Progress Bar */}
      {isProcessing && progress > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>{labels.progressLabel}</span>
            <span>{Math.round(progress * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Process Button */}
      <button
        onClick={handleProcess}
        disabled={isProcessing}
        className={`
          w-full py-3 px-6 rounded-lg font-medium transition-colors
          ${
            isProcessing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }
        `}
      >
        {isProcessing ? labels.buttonProcessing : labels.buttonReady}
      </button>
    </div>
  );
}
