import { Metadata } from 'next';
import { ArrowLeft, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { PortfolioGrid } from '@/components/PortfolioGrid';

export const metadata: Metadata = {
  title: 'Portfolio | Dream Hub',
  description: 'Showcasing our deployed projects and AI-powered solutions.',
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Header */}
      <div className="bg-black/50 border-b border-white/10 pt-8 pb-12 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Hub</span>
            </Link>
            <div className="px-4 py-1.5 rounded-full bg-nano-gold/10 text-nano-gold border border-nano-gold/20 text-sm font-medium flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Portfolio
            </div>
          </div>

          <h1 className="text-5xl font-serif text-white mb-4">Our Projects</h1>
          <p className="text-xl text-gray-400 max-w-2xl">
            A curated selection of deployed solutions &mdash; from luxury e-commerce to AI-powered platforms.
          </p>
        </div>
      </div>

      <PortfolioGrid />
    </div>
  );
}
