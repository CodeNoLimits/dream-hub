'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Download, Aperture, RefreshCw, ArrowLeft, ImageIcon } from 'lucide-react';
import Link from 'next/link';

export function VisualStudio() {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [model, setModel] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError('');
    setImage(null);

    try {
      const response = await fetch('/api/imagen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.details || data.error);
      }

      setImage(data.imageUrl);
      setModel(data.model || 'unknown');
    } catch (err: any) {
      setError(err.message || 'Image generation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Hub
      </Link>

      <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-12rem)]">
        {/* Controls Panel */}
        <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
          <div className="bg-black/40 border border-white/[0.06] rounded-2xl p-6 backdrop-blur">
            <h2 className="text-xl font-serif text-white mb-1 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-pink-400" />
              Visual Studio
            </h2>
            <p className="text-xs text-gray-500 mb-6">Powered by Imagen 3 + Gemini</p>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Un paysage cyberpunk avec des néons dorés et une pluie numérique..."
              className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-gray-200 placeholder:text-gray-600 focus:border-nano-gold/50 focus:outline-none resize-none mb-4"
            />

            <button
              onClick={generate}
              disabled={loading || !prompt.trim()}
              className="w-full py-3 bg-gradient-to-r from-pink-600 to-nano-gold text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-nano-gold/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'Generating...' : 'Matérialiser'}
            </button>

            {error && (
              <p className="text-red-400 text-xs mt-3 bg-red-500/10 p-2 rounded-lg border border-red-500/20">
                {error}
              </p>
            )}
          </div>

          {/* Info Panel */}
          <div className="bg-black/40 border border-white/[0.06] rounded-2xl p-6 backdrop-blur flex-grow">
            <h3 className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-wider">Paramètres</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Resolution</span><span>1024x1024</span></div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden"><div className="w-full h-full bg-nano-gold/40" /></div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Quality</span><span>HD</span></div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden"><div className="w-[80%] h-full bg-nano-gold/40" /></div>
              </div>
              {model && (
                <div className="mt-4 text-xs text-gray-500">
                  Model: <span className="text-nano-gold">{model}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-grow bg-black/20 border border-white/[0.06] rounded-2xl relative flex items-center justify-center overflow-hidden min-h-[400px]">
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }} />

          {loading ? (
            <div className="flex flex-col items-center gap-4 z-10">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-nano-gold/30 border-t-nano-gold rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-nano-gold animate-pulse" />
                </div>
              </div>
              <p className="text-nano-gold text-sm font-mono animate-pulse">Construction des pixels...</p>
            </div>
          ) : image ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full h-full group p-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="Generated" className="w-full h-full object-contain rounded-xl shadow-2xl" />
              <div className="absolute bottom-8 right-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <a
                  href={image}
                  download="dream-gen.png"
                  className="p-3 bg-black/60 backdrop-blur rounded-xl hover:bg-white/10 text-white border border-white/10"
                >
                  <Download className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-gray-600 z-10">
              <Aperture className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>En attente de données visuelles</p>
              <p className="text-xs mt-2 text-gray-700">Décrivez votre vision pour la matérialiser</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
