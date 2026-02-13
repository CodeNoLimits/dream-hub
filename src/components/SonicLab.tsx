'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Play, Loader2, Music, ArrowLeft, Mic, MicOff } from 'lucide-react';
import Link from 'next/link';

const VOICES = ['Fenrir', 'Kore', 'Leda', 'Puck', 'Zephyr'] as const;

type Mode = 'tts' | 'song';

export function SonicLab() {
  const [mode, setMode] = useState<Mode>('tts');
  const [text, setText] = useState('Bienvenue dans le laboratoire sonique. Je suis la voix de Gemini.');
  const [voice, setVoice] = useState<string>('Kore');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleSynthesize = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setError('');

    try {
      if (audioUrl) URL.revokeObjectURL(audioUrl);

      const endpoint = mode === 'song' ? '/api/song' : '/api/tts';
      const body = mode === 'song'
        ? { description: text, voice }
        : { text, voice };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (data.error) throw new Error(data.details || data.error);
      if (!data.audioUrl) throw new Error('No audio generated');

      setAudioUrl(data.audioUrl);
    } catch (err: any) {
      setError(err.message || 'Audio generation error.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (audioUrl && audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [audioUrl]);

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    setAudioUrl(null);
    setError('');
    if (newMode === 'song') {
      setText('A gentle acoustic melody about the sunrise over Jerusalem, with soft guitar and hopeful vocals');
    } else {
      setText('Bienvenue dans le laboratoire sonique. Je suis la voix de Gemini.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Hub
      </Link>

      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] relative overflow-hidden">
        {/* Background rings */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <div className="w-[500px] h-[500px] border border-nano-gold/30 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-[350px] h-[350px] border border-nano-gold/20 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
          <div className="absolute w-[200px] h-[200px] border border-nano-gold/10 rounded-full animate-[spin_15s_linear_infinite]" />
        </div>

        <div className="max-w-2xl w-full space-y-8 z-10">
          {/* Header */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-nano-gold/10 mb-6 border border-nano-gold/20 shadow-[0_0_40px_rgba(255,215,0,0.1)]"
            >
              {mode === 'song' ? (
                <Music className="w-8 h-8 text-nano-gold" />
              ) : (
                <Volume2 className="w-8 h-8 text-nano-gold" />
              )}
            </motion.div>
            <h1 className="text-4xl font-serif text-white mb-2">
              {mode === 'song' ? 'Song Generator' : 'Synth\u00e9tiseur Neural'}
            </h1>
            <p className="text-gray-400">
              {mode === 'song'
                ? 'Describe a song and Gemini will compose and perform it.'
                : 'Transformez le texte en parole vivante avec Gemini TTS.'}
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="flex justify-center">
            <div className="flex bg-black/40 rounded-full p-1 border border-white/10">
              <button
                onClick={() => switchMode('tts')}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  mode === 'tts'
                    ? 'bg-nano-gold text-black shadow-lg shadow-nano-gold/20'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Mic className="w-4 h-4" />
                Speech
              </button>
              <button
                onClick={() => switchMode('song')}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  mode === 'song'
                    ? 'bg-nano-gold text-black shadow-lg shadow-nano-gold/20'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Music className="w-4 h-4" />
                Song
              </button>
            </div>
          </div>

          {/* Text Input */}
          <div className="relative">
            <div className="absolute -inset-[1px] bg-gradient-to-r from-nano-gold/20 to-transparent rounded-2xl blur-sm" />
            <div className="relative bg-black/60 border border-white/10 rounded-2xl p-6">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-transparent text-lg text-center text-white placeholder-gray-600 resize-none h-32 focus:outline-none"
                placeholder={mode === 'song'
                  ? 'Describe your song: style, mood, instruments, lyrics...'
                  : 'Entrez votre texte ici...'}
              />
              <div className="text-right text-xs text-gray-600">{text.length}/3000</div>
            </div>
          </div>

          {/* Voice Selector */}
          <div className="flex items-center justify-center gap-2">
            <div className="flex bg-black/40 rounded-full p-1 border border-white/10">
              {VOICES.map(v => (
                <button
                  key={v}
                  onClick={() => setVoice(v)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    voice === v
                      ? 'bg-nano-gold text-black shadow-lg shadow-nano-gold/20'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Synthesize Button */}
          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSynthesize}
              disabled={loading || !text.trim()}
              className="relative px-10 py-4 bg-white text-black font-bold rounded-full flex items-center gap-3 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Play className="w-5 h-5 fill-current" />
              )}
              <span>
                {loading
                  ? (mode === 'song' ? 'Composing...' : 'Synth\u00e8se...')
                  : (mode === 'song' ? 'COMPOSE' : 'SYNTH\u00c9TISER')}
              </span>
              <div className="absolute inset-0 bg-nano-gold/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-center text-sm bg-red-500/10 py-3 rounded-xl border border-red-500/20">
              {error}
            </p>
          )}

          {/* Audio Player */}
          <AnimatePresence>
            {audioUrl && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full bg-nano-gold/5 border border-nano-gold/20 rounded-2xl p-4 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-nano-gold flex items-center justify-center text-black shrink-0">
                  <Music className="w-5 h-5" />
                </div>
                <audio ref={audioRef} controls src={audioUrl} className="w-full h-8" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
