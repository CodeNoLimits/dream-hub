'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DOC_REGISTRY } from '@/lib/doc-registry';

const TYPE_ICONS: Record<string, string> = {
  investor: '📈',
  research: '🔬',
  architecture: '🏗️',
  handover: '📋',
  audit: '🔍',
  executive: '📊',
  checklist: '✅',
  guide: '💻',
  onboarding: '🚀',
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export function DocumentGrid() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {DOC_REGISTRY.map((doc) => (
        <motion.div key={doc.slug} variants={item}>
          <Link
            href={`/doc/${doc.slug}`}
            className="group block relative h-full"
          >
            <div className="relative h-full bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 transition-all duration-500 hover:bg-white/[0.06] hover:border-white/[0.12] overflow-hidden hover:shadow-[0_8px_40px_rgba(0,0,0,0.3)]">
              {/* Accent gradient corner */}
              <div
                className="absolute top-0 right-0 w-32 h-32 opacity-[0.07] group-hover:opacity-[0.15] transition-opacity duration-500 rounded-bl-full"
                style={{ background: `radial-gradient(circle at top right, ${doc.accentColor}, transparent 70%)` }}
              />

              {/* Hover glow effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: `radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${doc.accentColor}08, transparent 60%)` }}
              />

              {/* Type badge */}
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-[0.15em] border"
                  style={{
                    color: doc.accentColor,
                    borderColor: doc.accentColor + '25',
                    backgroundColor: doc.accentColor + '10',
                  }}
                >
                  {doc.type}
                </span>
                <span className="text-sm">{TYPE_ICONS[doc.type] || '📄'}</span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-serif text-white group-hover:text-nano-gold transition-colors duration-300 mb-2 leading-snug">
                {doc.title}
              </h3>

              {/* Subtitle */}
              <p className="text-xs text-gray-500 mb-3 font-medium">{doc.subtitle}</p>

              {/* Description */}
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                {doc.description}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${doc.accentColor}60, transparent)` }}
              />

              {/* CTA */}
              <div className="mt-5 flex items-center gap-2 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                style={{ color: doc.accentColor }}
              >
                Read Document <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
