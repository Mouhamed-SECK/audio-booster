'use client';

import { useMemo, useState } from 'react';
import FileUploader, { UploadedFile } from './FileUploader';
import AudioPlayer from './AudioPlayer';
import ProcessingControls, { ProcessingOptions } from './ProcessingControls';
import ResultDownload from './ResultDownload';
import { processAudio, loadFFmpeg } from '@/lib/audio-processor';
import WaveformTimeline from './WaveformTimeline';
import { useI18n } from './I18nProvider';

type ProcessingState = 'idle' | 'loading' | 'processing' | 'complete' | 'error';

export default function TrimSilenceTool() {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [processedAudio, setProcessedAudio] = useState<Uint8Array | null>(null);
  const [state, setState] = useState<ProcessingState>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const text = {
    step1: isFr ? 'Étape 1 : importez votre fichier audio' : 'Step 1: Upload audio file',
    step2: isFr ? 'Étape 2 : analysez votre audio' : 'Step 2: Review your audio',
    labels: {
      filename: isFr ? 'Nom du fichier :' : 'Filename:',
      size: isFr ? 'Taille :' : 'Size:',
      duration: isFr ? 'Durée :' : 'Duration:',
      channels: isFr ? 'Canaux :' : 'Channels:',
    },
    changeFile: isFr ? '← Choisir un autre fichier' : '← Choose a different file',
    step3: isFr ? 'Étape 3 : configurez la suppression' : 'Step 3: Configure settings',
    loading: isFr ? 'Chargement de FFmpeg...' : 'Loading FFmpeg...',
    processing: isFr ? 'Traitement de l’audio...' : 'Processing audio...',
    waiting: isFr ? 'Merci de patienter quelques secondes' : 'This may take a moment',
    errorTitle: isFr ? 'Erreur de traitement' : 'Processing error',
    retry: isFr ? 'Réessayer' : 'Try again',
    step4: isFr ? 'Étape 4 : téléchargez le résultat' : 'Step 4: Download result',
    original: isFr ? 'Audio original' : 'Original audio',
    processed: isFr ? 'Audio épuré' : 'Processed audio',
    before: isFr ? 'Avant' : 'Before',
    after: isFr ? 'Après (silence supprimé)' : 'After (silence trimmed)',
    waveform: isFr ? 'Forme d’onde' : 'Waveform',
  };

  const processedBlob = useMemo(() => {
    if (!processedAudio || !uploadedFile) return null;
    const arrayBuffer =
      processedAudio.buffer instanceof ArrayBuffer
        ? processedAudio.buffer
        : processedAudio.slice().buffer;
    return new Blob([arrayBuffer], { type: uploadedFile.file.type || 'audio/mpeg' });
  }, [processedAudio, uploadedFile]);

  const handleFileSelected = (file: UploadedFile) => {
    setUploadedFile(file);
    setProcessedAudio(null);
    setState('idle');
    setError(null);
  };

  const handleProcess = async (options: ProcessingOptions) => {
    if (!uploadedFile) return;

    setState('loading');
    setError(null);
    setProgress(0);

    try {
      console.log('Loading FFmpeg...');

      // Load FFmpeg first
      await loadFFmpeg((prog) => {
        setProgress(prog * 0.5); // First 50% is loading
      });

      console.log('FFmpeg loaded, starting processing...');
      setState('processing');

      // Process the audio
      const result = await processAudio(
        uploadedFile.file,
        'trimSilence',
        {
          silenceThreshold: options.silenceThreshold || -50,
          silenceDuration: options.silenceDuration || 0.5,
        },
        (prog) => {
          setProgress(0.5 + prog * 0.5); // Last 50% is processing
        }
      );

      console.log('Processing complete!');
      setProcessedAudio(result);
      setState('complete');
    } catch (err) {
      console.error('Processing error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      setState('error');
    }
  };

  const handleReset = () => {
    setUploadedFile(null);
    setProcessedAudio(null);
    setState('idle');
    setProgress(0);
    setError(null);
  };

  return (
    <div className="space-y-8">
      {/* Step 1: File Upload */}
      {!uploadedFile && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{text.step1}</h2>
          <FileUploader onFileSelected={handleFileSelected} />
        </div>
      )}

      {/* Step 2: File Info & Original Audio Player */}
      {uploadedFile && state === 'idle' && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{text.step2}</h2>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">{text.labels.filename}</span>
                <span className="ml-2 font-medium text-gray-900">{uploadedFile.name}</span>
              </div>
              <div>
                <span className="text-gray-600">{text.labels.size}</span>
                <span className="ml-2 font-medium text-gray-900">{uploadedFile.formattedSize}</span>
              </div>
              <div>
                <span className="text-gray-600">{text.labels.duration}</span>
                <span className="ml-2 font-medium text-gray-900">{uploadedFile.formattedDuration}</span>
              </div>
              <div>
                <span className="text-gray-600">{text.labels.channels}</span>
                <span className="ml-2 font-medium text-gray-900">{uploadedFile.channels}</span>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <AudioPlayer audioFile={uploadedFile.file} title={text.original} />
            <WaveformTimeline file={uploadedFile.file} label={text.waveform} />
          </div>
          <button
            onClick={handleReset}
            className="mt-4 text-sm text-blue-600 hover:text-blue-700"
          >
            {text.changeFile}
          </button>
        </div>
      )}

      {/* Step 3: Processing Controls */}
      {uploadedFile && state === 'idle' && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{text.step3}</h2>
          <ProcessingControls
            toolType="trimSilence"
            onProcess={handleProcess}
            isProcessing={false}
          />
        </div>
      )}

      {/* Processing State */}
      {(state === 'loading' || state === 'processing') && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {state === 'loading' ? text.loading : text.processing}
            </h3>
            <p className="text-gray-600 mb-4">{text.waiting}</p>
            {progress > 0 && (
              <div className="max-w-md mx-auto">
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 transition-all duration-300"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">{Math.round(progress * 100)}%</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Error State */}
      {state === 'error' && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="text-lg font-semibold text-red-900 mb-1">{text.errorTitle}</h3>
                <p className="text-red-700">{error}</p>
                <button
                  onClick={handleReset}
                  className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  {text.retry}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Result */}
      {state === 'complete' && processedAudio && uploadedFile && (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{text.step4}</h2>

          {/* Before/After Comparison */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{text.original}</h3>
                <AudioPlayer audioFile={uploadedFile.file} title={text.before} />
                <WaveformTimeline file={uploadedFile.file} />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{text.processed}</h3>
                {processedBlob && (
                  <>
                    <AudioPlayer audioFile={processedBlob} title={text.after} />
                    <WaveformTimeline file={processedBlob} />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Download */}
          <ResultDownload
            audioData={processedAudio!}
            originalFileName={uploadedFile.name}
            onReset={handleReset}
          />
        </div>
      )}
    </div>
  );
}
