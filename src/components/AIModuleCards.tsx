'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Brain, ImageIcon, Volume2, ArrowRight } from 'lucide-react';

const MODULES = [
  {
    href: '/lab',
    title: 'Dream Architect',
    description: 'Décrivez une idée vague, notre IA génère le blueprint technique complet.',
    icon: Brain,
    color: '#8b5cf6',
    gradient: 'from-violet-900/30 to-indigo-900/20',
  },
  {
    href: '/studio',
    title: 'Visual Studio',
    description: 'Générez des images HD avec Imagen 3 et Gemini multimodal.',
    icon: ImageIcon,
    color: '#ec4899',
    gradient: 'from-pink-900/30 to-rose-900/20',
  },
  {
    href: '/voice',
    title: 'Sonic Lab',
    description: 'Synthèse vocale neurale avec 5 voix et Gemini TTS.',
    icon: Volume2,
    color: '#10b981',
    gradient: 'from-emerald-900/30 to-cyan-900/20',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export function AIModuleCards() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {MODULES.map((mod) => (
        <motion.div key={mod.href} variants={item}>
          <Link href={mod.href} className="group block">
            <div className={`relative h-52 rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-br ${mod.gradient} transition-all duration-500 hover:border-white/[0.12] hover:shadow-[0_8px_40px_rgba(0,0,0,0.3)]`}>
              {/* Glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 opacity-20 group-hover:opacity-40 transition-opacity duration-500 blur-2xl"
                style={{ background: mod.color }}
              />

              <div className="relative h-full flex flex-col justify-end p-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 backdrop-blur-md border transition-colors duration-300"
                  style={{
                    backgroundColor: mod.color + '15',
                    borderColor: mod.color + '30',
                  }}
                >
                  <mod.icon className="w-5 h-5" style={{ color: mod.color }} />
                </div>

                <h3 className="text-xl font-serif text-white mb-1 group-hover:text-nano-gold transition-colors">
                  {mod.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{mod.description}</p>

                <div className="mt-3 flex items-center gap-2 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0" style={{ color: mod.color }}>
                  Ouvrir <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
