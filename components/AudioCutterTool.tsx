'use client';

import { useMemo, useState } from 'react';
import FileUploader, { UploadedFile } from './FileUploader';
import AudioPlayer from './AudioPlayer';
import ResultDownload from './ResultDownload';
import WaveformTimeline from './WaveformTimeline';
import { loadFFmpeg, processAudio } from '@/lib/audio-processor';
import { useI18n } from './I18nProvider';

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function AudioCutterTool() {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [processedAudio, setProcessedAudio] = useState<Uint8Array | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState<number | null>(null);

  const duration = uploadedFile?.duration ?? 0;
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const copy = {
    step1: isFr ? '1. Importez votre audio' : '1. Upload your audio',
    step2: isFr ? '2. Prévisualisez & sélectionnez la zone à garder' : '2. Preview and select the segment to keep',
    originalTitle: isFr ? 'Audio original' : 'Original audio',
    waveform: isFr ? "Forme d'onde" : 'Waveform',
    startLabel: isFr ? 'Début' : 'Start',
    endLabel: isFr ? 'Fin' : 'End',
    totalDuration: isFr ? 'Durée totale' : 'Total duration',
    selectionDuration: isFr ? 'Segment sélectionné' : 'Selected segment',
    unknown: isFr ? 'Durée inconnue : la prévisualisation reste disponible.' : 'Unknown duration: preview remains available.',
    step3: isFr ? '3. Coupez et exportez' : '3. Cut and export',
    instructions: isFr
      ? 'Sélectionnez la portion souhaitée puis cliquez sur “Couper l’audio”. Vos fichiers restent locaux.'
      : 'Select the portion you want, then click “Cut audio”. Everything stays on your device.',
    buttonCut: isFr ? "Couper l'audio" : 'Cut audio',
    buttonLoading: isFr ? 'Découpage en cours…' : 'Cutting…',
    progressLabel: isFr ? 'Progression' : 'Progress',
    errorSegment: isFr ? 'La fin doit être supérieure au début.' : 'End time must be greater than start time.',
    genericError: isFr ? 'Le traitement a échoué.' : 'Processing failed.',
    step4: isFr ? '4. Résultat coupé' : '4. Cut result',
    processedTitle: isFr ? 'Segment conservé' : 'Kept segment',
    processedWave: isFr ? "Forme d'onde coupée" : 'Cut waveform',
  };

  const processedBlob = useMemo(() => {
    if (!processedAudio || !uploadedFile) return null;
    const arrayBuffer =
      processedAudio.buffer instanceof ArrayBuffer
        ? processedAudio.buffer
        : processedAudio.slice().buffer;
    return new Blob([arrayBuffer], { type: uploadedFile.file.type || 'audio/mpeg' });
  }, [processedAudio, uploadedFile]);

  const handleFileSelect = (file: UploadedFile) => {
    setUploadedFile(file);
    setProcessedAudio(null);
    setError(null);
    setStartTime(0);
    setEndTime(file.duration ?? null);
  };

  const handleProcess = async () => {
    if (!uploadedFile) return;

    const safeDuration = uploadedFile.duration ?? 0;
    const maxDuration = safeDuration > 0 ? safeDuration : Number.POSITIVE_INFINITY;
    const start = clamp(startTime, 0, maxDuration);
    const computedEnd = endTime ?? (safeDuration > 0 ? safeDuration : undefined);

    if (computedEnd !== undefined && computedEnd <= start) {
      setError(copy.errorSegment);
      return;
    }

    setIsProcessing(true);
    setProgress(0);
    setError(null);

    try {
      await loadFFmpeg((prog) => setProgress(prog * 0.5));

      const result = await processAudio(
        uploadedFile.file,
        'cut',
        { startTime: start, endTime: computedEnd },
        (prog) => setProgress(0.5 + prog * 0.5)
      );

      setProcessedAudio(result);
      setProgress(1);
    } catch (err) {
      console.error('Processing error:', err);
      setError(err instanceof Error ? err.message : copy.genericError);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartChange = (value: number) => {
    if (endTime !== null && value >= endTime) {
      setStartTime(endTime - 0.5);
      return;
    }
    setStartTime(value);
  };

  const handleEndChange = (value: number) => {
    if (value <= startTime) {
      setEndTime(startTime + 0.5);
      return;
    }
    setEndTime(value);
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold mb-4">{copy.step1}</h2>
        <FileUploader onFileSelected={handleFileSelect} />
      </section>

      {uploadedFile && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">{copy.step2}</h2>
          <div className="space-y-4">
            <AudioPlayer audioFile={uploadedFile.file} title={copy.originalTitle} />
            <WaveformTimeline file={uploadedFile.file} label={copy.waveform} />
            {duration ? (
              <div className="surface-section space-y-5">
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-sm font-medium text-softBlack mb-1 block">
                      {copy.startLabel} ({startTime.toFixed(1)} s)
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={duration}
                      step={0.1}
                      value={startTime}
                      onChange={(e) => handleStartChange(parseFloat(e.target.value))}
                      disabled={isProcessing}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-softBlack mb-1 block">
                      {copy.endLabel} ({(endTime ?? duration).toFixed(1)} s)
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={duration}
                      step={0.1}
                      value={endTime ?? duration}
                      onChange={(e) => handleEndChange(parseFloat(e.target.value))}
                      disabled={isProcessing}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-500">
                  <div>
                    <p className="font-semibold text-softBlack">{copy.totalDuration}</p>
                    <p>{duration.toFixed(1)} s</p>
                  </div>
                  <div>
                    <p className="font-semibold text-softBlack">{copy.selectionDuration}</p>
                    <p>{((endTime ?? duration) - startTime).toFixed(1)} s</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">{copy.unknown}</p>
            )}
          </div>
        </section>
      )}

      {uploadedFile && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">{copy.step3}</h2>
          <div className="surface-section space-y-4">
            <p className="text-gray-600">{copy.instructions}</p>
            <button
              onClick={handleProcess}
              disabled={isProcessing}
              className="btn-primary w-full md:w-auto"
            >
              {isProcessing ? copy.buttonLoading : copy.buttonCut}
            </button>

            {progress > 0 && isProcessing && (
              <div>
                <div className="flex justify-between text-sm text-gray-500 mb-2">
                  <span>{copy.progressLabel}</span>
                  <span>{Math.round(progress * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-200"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
          </div>
        </section>
      )}

      {processedBlob && uploadedFile && (
        <section>
          <h2 className="text-2xl font-semibold mb-4">{copy.step4}</h2>
          <div className="space-y-4">
            <AudioPlayer audioFile={processedBlob} title={copy.processedTitle} />
            <WaveformTimeline file={processedBlob} label={copy.processedWave} />
            <ResultDownload
              audioData={processedAudio!}
              originalFileName={uploadedFile.file.name}
              suggestedName="audio-coupe"
            />
          </div>
        </section>
      )}
    </div>
  );
}
