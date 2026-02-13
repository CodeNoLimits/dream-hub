import { getDreamTree } from '@/lib/filesystem';
import { DOC_REGISTRY } from '@/lib/doc-registry';
import { ProjectCard } from '@/components/ProjectCard';
import { DashboardHero } from '@/components/DashboardHero';
import { DocumentGrid } from '@/components/DocumentGrid';
import { AIModuleCards } from '@/components/AIModuleCards';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const rootNode = await getDreamTree();

  if (!rootNode || !rootNode.children) {
    return (
      <div className="flex items-center justify-center min-h-screen text-nano-gold">
        Error loading filesystem.
      </div>
    );
  }

  const folders = rootNode.children.filter(c => c.type === 'directory' && c.name !== 'dream-hub');

  return (
    <div className="container mx-auto px-4 py-8">

      <DashboardHero folderCount={folders.length} docCount={DOC_REGISTRY.length} />

      {/* AI Modules Section */}
      <section className="mb-24">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-transparent rounded-full" />
          <div>
            <h2 className="text-3xl font-serif text-white">AI Laboratory</h2>
            <p className="text-sm text-gray-500 mt-1">Multimodal AI tools powered by Gemini 2.5</p>
          </div>
        </div>

        <AIModuleCards />
      </section>

      {/* Documents Section */}
      <section className="mb-24">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-1 h-8 bg-gradient-to-b from-nano-gold to-transparent rounded-full" />
            <div>
              <h2 className="text-3xl font-serif text-white">Strategic Documents</h2>
              <p className="text-sm text-gray-500 mt-1">{DOC_REGISTRY.length} curated intelligence reports</p>
            </div>
          </div>
          <Link href="/knowledge" className="text-sm text-gray-500 hover:text-nano-gold transition-colors flex items-center gap-2 group">
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <DocumentGrid />
      </section>

      {/* Projects Section */}
      <section className="mb-24">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-transparent rounded-full" />
          <div>
            <h2 className="text-3xl font-serif text-white">Project Spaces</h2>
            <p className="text-sm text-gray-500 mt-1">{folders.length} active workspaces</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {folders.map((child, index) => (
            <ProjectCard key={child.path} node={child} index={index} />
          ))}
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="mb-24">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-transparent rounded-full" />
            <div>
              <h2 className="text-3xl font-serif text-white">Portfolio</h2>
              <p className="text-sm text-gray-500 mt-1">Deployed projects &amp; consulting services</p>
            </div>
          </div>
          <Link href="/portfolio" className="text-sm text-gray-500 hover:text-nano-gold transition-colors flex items-center gap-2 group">
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/portfolio" className="group bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:border-nano-gold/20 transition-all">
            <div className="text-3xl font-serif text-nano-gold mb-2">9</div>
            <div className="text-white font-medium mb-1">Live Projects</div>
            <div className="text-sm text-gray-500">From e-commerce to AI platforms</div>
          </Link>
          <a href="https://dreamnova-consult.vercel.app" target="_blank" rel="noopener noreferrer" className="group bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:border-cyan-500/20 transition-all">
            <div className="text-3xl font-serif text-cyan-400 mb-2">AI</div>
            <div className="text-white font-medium mb-1">DreamNova Consult</div>
            <div className="text-sm text-gray-500">Diagnostic, Audit, POC, Custom Dev</div>
          </a>
          <a href="https://dreamnova-formation-ia.vercel.app" target="_blank" rel="noopener noreferrer" className="group bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:border-emerald-500/20 transition-all">
            <div className="text-3xl font-serif text-emerald-400 mb-2">IA</div>
            <div className="text-white font-medium mb-1">Formation IA</div>
            <div className="text-sm text-gray-500">AI training &amp; certification programs</div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 py-12 border-t border-white/5 text-center">
        <p className="text-gray-600 text-sm font-light tracking-widest uppercase">
          Dream Hub &bull; DreamNova &bull; Na Nach Nachma Nachman MeUman
        </p>
      </footer>
    </div>
  );
}
