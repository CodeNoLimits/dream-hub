import { getDreamTree } from '@/lib/filesystem';
import { DOC_REGISTRY } from '@/lib/doc-registry';
import { ProjectCard } from '@/components/ProjectCard';
import { Zap, FileText, Folder, BookOpen, ArrowRight } from 'lucide-react';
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

  // Separate folders (projects) from files
  const folders = rootNode.children.filter(c => c.type === 'directory' && c.name !== 'dream-hub');
  const files = rootNode.children.filter(c => c.type === 'file' && c.name.endsWith('.md'));

  return (
    <div className="container mx-auto px-4 py-20">
      
      {/* Hero Section */}
      <div className="mb-24 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-nano-gold/10 blur-[100px] rounded-full pointer-events-none" />
        
        <h1 className="text-7xl md:text-8xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-white via-nano-gold to-white mb-6 animate-float">
          Dream Hub
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
          Your Universal Luxury Interface. <br/>
          <span className="text-nano-gold">Powered by Nano Banana Pro × Gemini 2.5.</span>
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
           <div className="px-6 py-2 rounded-full border border-nano-gold/30 bg-black/40 backdrop-blur text-sm text-nano-gold flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             AI Agents Active
           </div>
           <div className="px-6 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur text-sm text-gray-300 flex items-center gap-2">
             <Zap className="w-4 h-4 text-purple-400" />
             {folders.length} Projects
           </div>
           <div className="px-6 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur text-sm text-gray-300 flex items-center gap-2">
             <FileText className="w-4 h-4 text-cyan-400" />
             {DOC_REGISTRY.length} Documents
           </div>
           <Link href="/knowledge" className="px-6 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur text-sm text-gray-300 flex items-center gap-2 hover:border-nano-gold/30 hover:text-nano-gold transition-colors">
             <BookOpen className="w-4 h-4" />
             Knowledge Base
           </Link>
        </div>
      </div>

      {/* Documents Section */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-[1px] bg-nano-gold block" />
            <h2 className="text-3xl font-serif text-white">Strategic Documents</h2>
          </div>
          <Link href="/knowledge" className="text-sm text-gray-500 hover:text-nano-gold transition-colors flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DOC_REGISTRY.map((doc, idx) => (
            <Link
              key={doc.slug}
              href={`/doc/${doc.slug}`}
              className="group bg-black/30 border border-white/5 hover:border-white/20 rounded-xl p-6 transition-all duration-300 hover:bg-white/5 relative overflow-hidden"
            >
              {/* Accent dot */}
              <div 
                className="absolute top-0 right-0 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ background: `radial-gradient(circle at top right, ${doc.accentColor}, transparent)` }}
              />
              
              <div className="flex items-start gap-3 mb-3">
                <span 
                  className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: doc.accentColor, backgroundColor: doc.accentColor + '15' }}
                >
                  {doc.type}
                </span>
              </div>

              <h3 className="text-lg font-serif text-white group-hover:text-nano-gold transition-colors mb-1">
                {doc.title}
              </h3>
              <p className="text-xs text-gray-500 mb-3">{doc.subtitle}</p>
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                {doc.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-nano-gold text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                Read Document <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="mb-20">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-10 h-[1px] bg-nano-gold block" />
          <h2 className="text-3xl font-serif text-white">Project Spaces</h2>
          <span className="text-sm text-gray-500 ml-2">({folders.length})</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {folders.map((child, index) => (
            <ProjectCard key={child.path} node={child} index={index} />
          ))}
        </div>
      </section>

      {/* Footer Branding */}
      <div className="mt-32 text-center text-gray-600 text-sm font-light tracking-widest uppercase">
         Powered by Dream OS V5 &bull; CodeNoLimits &bull; Na Nach Nachma Nachman MeUman
      </div>
    </div>
  );
}
