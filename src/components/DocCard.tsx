'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { DocEntry } from '@/lib/doc-registry';

export function DocCard({ doc, index }: { doc: DocEntry; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: 'easeOut' }}
    >
      <Link
        href={`/doc/${doc.slug}`}
        className="group block bg-black/30 border border-white/5 hover:border-white/20 rounded-xl p-6 transition-all duration-300 hover:bg-white/5 relative overflow-hidden h-full"
      >
        {/* Accent glow */}
        <div
          className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at top right, ${doc.accentColor}, transparent)` }}
        />

        {/* Bottom shimmer on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(to right, transparent, ${doc.accentColor}, transparent)` }}
        />

        <div className="flex items-start gap-3 mb-3">
          <span
            className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest"
            style={{ color: doc.accentColor, backgroundColor: doc.accentColor + '15' }}
          >
            {doc.type}
          </span>
        </div>

        <h3 className="text-lg font-serif text-white group-hover:text-nano-gold transition-colors duration-300 mb-1">
          {doc.title}
        </h3>
        <p className="text-xs text-gray-500 mb-3">{doc.subtitle}</p>
        <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
          {doc.description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-nano-gold text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
          Read Document <ArrowRight className="w-3 h-3" />
        </div>
      </Link>
    </motion.div>
  );
}
