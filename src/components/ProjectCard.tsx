'use client';

import { motion } from 'framer-motion';
import { FileText, Folder, Lock } from 'lucide-react';
import Link from 'next/link';
import { DreamNode } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  node: DreamNode;
  index: number;
}

export function ProjectCard({ node, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group"
    >
      <Link href={`/project/${encodeURIComponent(node.id)}`}>
        <div className="relative h-64 w-full rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 group-hover:border-nano-gold/50 group-hover:shadow-[0_0_30px_rgba(255,215,0,0.15)] flex flex-col">
          
          {/* Top Gradient Accent */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-nano-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Icon Area */}
          <div className="flex-1 flex items-center justify-center relative">
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
             <div className="p-4 rounded-full bg-white/5 group-hover:bg-nano-gold/20 transition-colors duration-300 border border-white/10 group-hover:border-nano-gold/30">
                {node.type === 'directory' ? (
                  <Folder className="w-12 h-12 text-gray-400 group-hover:text-nano-gold transition-colors duration-300" />
                ) : (
                  <FileText className="w-12 h-12 text-gray-400 group-hover:text-nano-accent transition-colors duration-300" />
                )}
             </div>
          </div>

          {/* Info Area */}
          <div className="p-5 bg-black/40 border-t border-white/5">
            <h3 className="text-lg font-medium text-white truncate group-hover:text-nano-gold transition-colors font-serif tracking-wide">
              {node.name}
            </h3>
            <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
               <span>{node.type === 'directory' ? 'Project Folder' : node.language || 'File'}</span>
               <span>{(node.size / 1024).toFixed(1)} KB</span>
            </div>
          </div>

        </div>
      </Link>
    </motion.div>
  );
}
