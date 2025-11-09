'use client';

import { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';

interface WaveformTimelineProps {
  file?: File | Blob | null;
  label?: string;
  height?: number;
  className?: string;
}

export default function WaveformTimeline({
  file,
  label,
  height = 120,
  className = '',
}: WaveformTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !file) {
      setIsReady(false);
      return;
    }

    const wavesurfer = WaveSurfer.create({
      container: containerRef.current,
      height,
      waveColor: 'rgba(15, 15, 15, 0.2)',
      progressColor: '#3A7DFF',
      cursorColor: '#8A3FFC',
      barWidth: 2,
      barGap: 1,
      barRadius: 2,
      responsive: true,
      normalize: true,
    });

    setIsReady(false);
    wavesurferRef.current = wavesurfer;
    wavesurfer.loadBlob(file);

    wavesurfer.on('ready', () => {
      setIsReady(true);
    });

    return () => {
      wavesurfer.destroy();
      wavesurferRef.current = null;
    };
  }, [file, height]);

  if (!file) {
    return null;
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {label && <p className="text-sm font-medium text-softBlack">{label}</p>}
      <div className="surface-section p-4">
        <div
          ref={containerRef}
          className="w-full"
          style={{ opacity: isReady ? 1 : 0.4, transition: 'opacity 200ms ease' }}
        />
        {!isReady && (
          <p className="text-xs text-[rgba(15,15,15,0.55)] mt-3">
            Préparation de la forme d'onde…
          </p>
        )}
      </div>
    </div>
  );
}
