'use client';

import { useState, useRef } from 'react';
import { Volume2, VolumeX, Loader2, Play, Square } from 'lucide-react';

interface GeminiTTSPlayerProps {
  text: string;
  accentColor?: string;
}

export function GeminiTTSPlayer({ text, accentColor = '#D4AF37' }: GeminiTTSPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlay = async () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.slice(0, 1500) }),
      });

      if (!response.ok) {
        throw new Error('TTS generation failed');
      }

      const data = await response.json();
      
      if (data.audioUrl) {
        const audio = new Audio(data.audioUrl);
        audioRef.current = audio;
        
        audio.onended = () => setIsPlaying(false);
        audio.onerror = () => {
          setError('Playback failed');
          setIsPlaying(false);
        };
        
        await audio.play();
        setIsPlaying(true);
      }
    } catch (e) {
      // Fallback to Web Speech API
      try {
        const utterance = new SpeechSynthesisUtterance(text.slice(0, 500));
        utterance.rate = 0.9;
        utterance.onend = () => setIsPlaying(false);
        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
      } catch {
        setError('TTS unavailable');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    window.speechSynthesis?.cancel();
    setIsPlaying(false);
  };

  return (
    <div className="inline-flex items-center gap-3">
      <button
        onClick={isPlaying ? handleStop : handlePlay}
        disabled={isLoading}
        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border"
        style={{
          borderColor: accentColor + '40',
          color: isPlaying ? '#000' : accentColor,
          backgroundColor: isPlaying ? accentColor : 'transparent',
        }}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : isPlaying ? (
          <Square className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4" />
        )}
        {isLoading ? 'Generating…' : isPlaying ? 'Stop' : 'Listen'}
      </button>

      {/* Audio waveform indicator */}
      {isPlaying && (
        <div className="flex items-center gap-0.5 h-5">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-0.5 rounded-full animate-pulse"
              style={{
                backgroundColor: accentColor,
                height: `${8 + Math.random() * 12}px`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${0.4 + Math.random() * 0.4}s`,
              }}
            />
          ))}
        </div>
      )}

      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
