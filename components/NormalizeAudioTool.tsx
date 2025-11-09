'use client';

import { useMemo, useState } from 'react';
import FileUploader, { UploadedFile } from './FileUploader';
import AudioPlayer from './AudioPlayer';
import ProcessingControls, { ProcessingOptions } from './ProcessingControls';
import ResultDownload from './ResultDownload';
import WaveformTimeline from './WaveformTimeline';
import { loadFFmpeg, processAudio } from '@/lib/audio-processor';
import { useI18n } from './I18nProvider';

export default function NormalizeAudioTool() {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [processedAudio, setProcessedAudio] = useState<Uint8Array | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const text = {
    upload: isFr ? '1. Importez votre fichier audio' : '1. Upload your audio file',
    previewOriginal: isFr ? '2. Prévisualisez l’audio original' : '2. Preview original audio',
    controls: isFr ? '3. Lancez la normalisation' : '3. Normalize your audio',
    errorTitle: isFr ? 'Erreur :' : 'Error:',
    previewProcessed: isFr ? '4. Écoutez l’audio normalisé' : '4. Preview normalized audio',
    download: isFr ? '5. Téléchargez votre audio normalisé' : '5. Download your normalized audio',
    waveform: isFr ? 'Forme d’onde' : 'Waveform',
    original: isFr ? 'Audio original' : 'Original audio',
    normalized: isFr ? 'Audio normalisé' : 'Normalized audio',
    genericError: isFr ? 'Le traitement a échoué.' : 'Processing failed',
  };

  const handleFileSelect = (file: UploadedFile) => {
    setUploadedFile(file);
    setProcessedAudio(null);
    setError(null);
  };

  const handleProcess = async (options: ProcessingOptions) => {
    if (!uploadedFile) return;

    setIsProcessing(true);
    setProgress(0);
    setError(null);

    try {
      // Load FFmpeg
      await loadFFmpeg((prog) => {
        setProgress(prog); // 0-100% for combined loading/processing
      });

      // Process audio with normalization
      const result = await processAudio(
        uploadedFile.file,
        'normalize',
        {
          targetLevel: options.targetLevel || -16,
        },
        (prog) => {
          setProgress(prog);
        }
      );

      setProcessedAudio(result);

      setProgress(1);
    } catch (err) {
      console.error('Processing error:', err);
      setError(err instanceof Error ? err.message : text.genericError);
    } finally {
      setIsProcessing(false);
    }
  };

  const processedBlob = useMemo(() => {
    if (!processedAudio || !uploadedFile) return null;
    const arrayBuffer =
      processedAudio.buffer instanceof ArrayBuffer
        ? processedAudio.buffer
        : processedAudio.slice().buffer;
    return new Blob([arrayBuffer], { type: uploadedFile.file.type || 'audio/mpeg' });
  }, [processedAudio, uploadedFile]);

  return (
    <div className="space-y-8">
      {/* File Upload Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">{text.upload}</h2>
        <FileUploader onFileSelected={handleFileSelect} />
      </section>

      {/* Original Audio Preview */}
      {uploadedFile && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">{text.previewOriginal}</h2>
          <div className="space-y-4">
            <AudioPlayer audioFile={uploadedFile.file} title={text.original} />
            <WaveformTimeline file={uploadedFile.file} label={text.waveform} />
          </div>
        </section>
      )}

      {/* Processing Controls */}
      {uploadedFile && !processedAudio && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">{text.controls}</h2>
          <ProcessingControls
            toolType="normalize"
            onProcess={handleProcess}
            isProcessing={isProcessing}
            progress={progress}
          />
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              <p className="font-semibold">{text.errorTitle}</p>
              <p>{error}</p>
            </div>
          )}
        </section>
      )}

      {/* Processed Audio Preview */}
      {processedBlob && uploadedFile && (
        <>
          <section>
            <h2 className="text-2xl font-semibold mb-4">{text.previewProcessed}</h2>
            <div className="space-y-4">
              <AudioPlayer audioFile={processedBlob} title={text.normalized} />
              <WaveformTimeline file={processedBlob} label={text.waveform} />
            </div>
          </section>

          {/* Download Section */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">{text.download}</h2>
            <ResultDownload
              audioData={processedAudio!}
              originalFileName={uploadedFile?.file.name || 'audio'}
              suggestedName="normalized-audio"
            />
          </section>
        </>
      )}
    </div>
  );
}
