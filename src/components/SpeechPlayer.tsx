'use client';

import { useState, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

export function SpeechPlayer({ text }: { text: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [supported, setSupported] = useState(false);
  const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSupported(true);
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.0;
      u.pitch = 1.0;
      
      // Attempt to find a "Premium" voice if available (e.g., Google or Samantha)
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Samantha'));
      if (preferredVoice) u.voice = preferredVoice;

      u.onend = () => setIsPlaying(false);
      setUtterance(u);
    }
  }, [text]);

  const togglePlay = () => {
    if (!supported || !utterance) return;
    
    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else {
        window.speechSynthesis.speak(utterance);
      }
      setIsPlaying(true);
    }
  };

  if (!supported) return null;

  return (
    <button
      onClick={togglePlay}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-nano-gold/20 hover:text-nano-gold border border-white/10 hover:border-nano-gold/40 transition-all font-medium text-sm backdrop-blur group"
    >
      {isPlaying ? (
        <Pause className="w-4 h-4 text-nano-gold" />
      ) : (
        <Play className="w-4 h-4 text-nano-gold group-hover:scale-110 transition-transform" />
      )}
      <span className="text-gray-300 group-hover:text-white">Listen to Brief</span>
      <Volume2 className="w-3 h-3 text-gray-500 ml-2" />
    </button>
  );
}
