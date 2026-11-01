import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Square, Loader2 } from 'lucide-react';

interface ReadAloudButtonProps {
  text: string;
  language?: 'hi' | 'en';
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ReadAloudButton: React.FC<ReadAloudButtonProps> = ({
  text,
  language = 'hi',
  label,
  size = 'md',
  className = ''
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    // Cancel ongoing speech when text changes or component unmounts
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text]);

  const cleanTextForSpeech = (raw: string): string => {
    // Strip markdown formatting, URLs, and noisy symbols for pleasant listening
    return raw
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[*_#`~[\]]/g, '')
      .replace(/[|•-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const synth = window.speechSynthesis;

    // Resume if paused
    if (isPlaying && isPaused) {
      synth.resume();
      setIsPaused(false);
      return;
    }

    // Stop any existing utterance
    synth.cancel();

    const spokenText = cleanTextForSpeech(text);
    if (!spokenText) return;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.95; // Slightly slower, calm cadence for clear comprehension
    utterance.pitch = 1.0;

    // Try finding an Indian Hindi voice if available
    const voices = synth.getVoices();
    const preferredVoice = voices.find(v => 
      (language === 'hi' && (v.lang.includes('hi') || v.name.includes('Hindi'))) ||
      (language === 'en' && (v.lang.includes('en-IN') || v.name.includes('India')))
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utteranceRef.current = utterance;
    synth.speak(utterance);
  };

  const handlePause = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const handleStop = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  };

  if (!isSupported) {
    return null;
  }

  const defaultLabel = language === 'hi' ? 'सुनकर समझें' : 'Read Aloud';
  const displayLabel = label !== undefined ? label : defaultLabel;

  if (size === 'sm') {
    return (
      <div className={`inline-flex items-center gap-1 ${className}`}>
        {!isPlaying ? (
          <button
            type="button"
            onClick={handlePlay}
            title={displayLabel}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-semibold border border-emerald-200 transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
            {displayLabel && <span>{displayLabel}</span>}
          </button>
        ) : (
          <div className="inline-flex items-center gap-1 bg-emerald-100 border border-emerald-300 rounded-lg p-0.5 animate-pulse">
            <button
              type="button"
              onClick={isPaused ? handlePlay : handlePause}
              title={isPaused ? 'Resume' : 'Pause'}
              className="p-1 rounded text-emerald-900 hover:bg-emerald-200 cursor-pointer"
            >
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
            <button
              type="button"
              onClick={handleStop}
              title="Stop"
              className="p-1 rounded text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Square className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      {!isPlaying ? (
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-sm transition-all cursor-pointer"
        >
          <Volume2 className="w-4 h-4 text-emerald-100 animate-bounce" />
          <span>{displayLabel}</span>
        </button>
      ) : (
        <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-300 rounded-xl px-2.5 py-1 text-xs text-emerald-900 font-semibold shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-1"></span>
          <span>{isPaused ? 'रुका हुआ' : 'सुनाया जा रहा है...'}</span>
          <button
            type="button"
            onClick={isPaused ? handlePlay : handlePause}
            className="p-1 rounded-lg hover:bg-emerald-200 text-emerald-900 cursor-pointer ml-1"
            title={isPaused ? 'जारी रखें (Resume)' : 'रोकें (Pause)'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleStop}
            className="p-1 rounded-lg hover:bg-rose-100 text-rose-700 cursor-pointer"
            title="बंद करें (Stop)"
          >
            <Square className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
