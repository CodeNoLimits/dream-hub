'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Cpu, Rocket, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Blueprint {
  name: string;
  slogan: string;
  description: string;
  techStack: string[];
  features: string[];
}

export function DreamArchitect() {
  const [idea, setIdea] = useState('');
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!idea.trim()) return;

    setLoading(true);
    setError('');
    setBlueprint(null);

    try {
      const response = await fetch('/api/blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      });

      if (!response.ok) throw new Error('API error');

      const data = await response.json();
      if (data.error) throw new Error(data.details || data.error);
      setBlueprint(data);
    } catch (err: any) {
      setError(err.message || 'Les connexions neuronales sont surchargées. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4">
      {/* Back link */}
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Hub
      </Link>

      {/* Main Card */}
      <div className="relative w-full max-w-4xl mx-auto">
        {/* Glow border */}
        <div className="absolute -inset-[1px] bg-gradient-to-r from-nano-gold/30 via-amber-500/20 to-nano-gold/30 rounded-3xl blur-sm" />

        <div className="relative bg-black/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nano-gold/10 border border-nano-gold/20 text-nano-gold text-xs font-medium mb-4">
              <Sparkles className="w-3 h-3" /> Propulsé par Gemini AI
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
              L&apos;Architecte de Rêves
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto">
              Décrivez une idée vague. Notre IA générera instantanément le plan technique,
              le nom et la vision de votre futur projet.
            </p>
          </div>

          {/* Input */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <input
              type="text"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Ex: Un réseau social pour les chats mélomanes..."
              className="flex-grow bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-nano-gold/50 focus:ring-1 focus:ring-nano-gold/30 transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !idea.trim()}
              className="px-8 py-4 bg-gradient-to-r from-nano-gold to-amber-600 text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-nano-gold/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
              {loading ? 'Conception...' : 'Générer le Blueprint'}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-400 text-center mb-6 text-sm bg-red-500/10 py-3 rounded-xl border border-red-500/20">
              {error}
            </div>
          )}

          {/* Blueprint Result */}
          <AnimatePresence>
            {blueprint && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden"
              >
                {/* Corner glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-nano-gold/10 blur-[60px] rounded-full" />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6 border-b border-white/5 pb-6">
                    <div>
                      <h3 className="text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-nano-gold to-amber-400 mb-1">
                        {blueprint.name}
                      </h3>
                      <p className="text-lg text-gray-300 italic">&ldquo;{blueprint.slogan}&rdquo;</p>
                    </div>
                    <div className="px-3 py-1 bg-nano-gold/10 border border-nano-gold/20 rounded-lg text-nano-gold text-xs font-mono tracking-wider">
                      CONFIDENTIAL // BLUEPRINT
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <p className="text-gray-300 leading-relaxed">{blueprint.description}</p>
                  </div>

                  {/* Tech + Features */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                        <Cpu className="w-4 h-4" /> Stack Technique
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {blueprint.techStack?.map((tech, i) => (
                          <span key={i} className="px-3 py-1.5 bg-nano-gold/10 border border-nano-gold/20 text-nano-gold rounded-md text-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                        <Rocket className="w-4 h-4" /> Fonctionnalités Clés
                      </h4>
                      <ul className="space-y-2">
                        {blueprint.features?.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-nano-gold flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
