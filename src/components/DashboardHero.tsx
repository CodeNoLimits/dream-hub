'use client';

import { motion } from 'framer-motion';
import { Zap, FileText, BookOpen, Activity } from 'lucide-react';
import Link from 'next/link';

interface DashboardHeroProps {
  folderCount: number;
  docCount: number;
}

export function DashboardHero({ folderCount, docCount }: DashboardHeroProps) {
  return (
    <div className="mb-24 text-center relative py-12">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-nano-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-nano-gold to-white mb-6 leading-tight">
          Dream Hub
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-xl text-gray-400 max-w-2xl mx-auto font-light"
      >
        Your Universal Luxury Interface. <br/>
        <span className="text-nano-gold">Powered by Nano Banana Pro × Gemini 2.5.</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 flex justify-center gap-3 flex-wrap"
      >
        <StatusPill icon={<Activity className="w-4 h-4" />} color="green">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          AI Agents Active
        </StatusPill>
        <StatusPill icon={<Zap className="w-4 h-4 text-purple-400" />}>
          {folderCount} Projects
        </StatusPill>
        <StatusPill icon={<FileText className="w-4 h-4 text-cyan-400" />}>
          {docCount} Documents
        </StatusPill>
        <Link href="/knowledge">
          <StatusPill icon={<BookOpen className="w-4 h-4" />} interactive>
            Knowledge Base
          </StatusPill>
        </Link>
      </motion.div>
    </div>
  );
}

function StatusPill({
  children,
  icon,
  color,
  interactive,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  color?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={`px-5 py-2 rounded-full border bg-black/40 backdrop-blur-sm text-sm flex items-center gap-2
        ${color === 'green' ? 'border-nano-gold/30 text-nano-gold' : 'border-white/10 text-gray-300'}
        ${interactive ? 'hover:border-nano-gold/40 hover:text-nano-gold cursor-pointer transition-all hover:bg-white/5' : ''}
      `}
    >
      {icon}
      {children}
    </div>
  );
}
