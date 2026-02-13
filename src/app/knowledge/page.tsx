import { getDreamTree } from '@/lib/filesystem';
import { getAllMarkdownFiles } from '@/lib/knowledge';
import { ArrowLeft, Search, FileText, BookOpen } from 'lucide-react';
import Link from 'next/link';
import Markdown from 'react-markdown';

export const dynamic = 'force-dynamic';

export default async function KnowledgeBase() {
  const rootTree = await getDreamTree();
  if (!rootTree) return <div>Error loading knowledge base using root tree.</div>;

  const docs = await getAllMarkdownFiles(rootTree);

  return (
    <div className="min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-black/50 border-b border-white/10 pt-20 pb-12 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4">
           
           <div className="flex items-center justify-between mb-8">
              <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Grid</span>
              </Link>
              <div className="px-4 py-1.5 rounded-full bg-nano-gold/10 text-nano-gold border border-nano-gold/20 text-sm font-medium flex items-center gap-2">
                 <BookOpen className="w-4 h-4" />
                 {docs.length} Knowledge Artifacts Found
              </div>
           </div>

           <h1 className="text-5xl font-serif text-white mb-6">Global Knowledge Base</h1>
           <p className="text-xl text-gray-400 max-w-2xl">
             Aggregated intelligence from all projects in your extensive workspace. 
             <br/>Readable, Searchable, Human-Centric.
           </p>

           {/* Search Bar Placeholder (Functional in v2) */}
           <div className="mt-8 relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search across all documentation..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-nano-gold/50 transition-colors"
                disabled
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-600">
                 (Auto-indexed)
              </div>
           </div>
        </div>
      </div>

      {/* Docs Grid */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
         
         {/* Sidebar Navigation */}
         <div className="lg:col-span-1 space-y-8">
            <div className="sticky top-48">
               <h3 className="text-nano-gold font-serif text-lg mb-4">Sources</h3>
               <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                  {Array.from(new Set(docs.map(d => d.projectId))).map(project => (
                     <div key={project} className="group cursor-pointer">
                        <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors mb-1">
                           {project}
                        </div>
                        <div className="pl-3 border-l border-white/10 space-y-1">
                           {docs.filter(d => d.projectId === project).map(doc => (
                              <Link key={doc.id} href={`#${doc.id}`} className="block text-xs text-gray-500 hover:text-nano-gold transition-colors truncate">
                                 {doc.filename}
                              </Link>
                           ))}
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Main Content Stream */}
         <div className="lg:col-span-3 space-y-20">
            {docs.map((doc) => (
               <div key={doc.id} id={doc.id} className="scroll-mt-40 group">
                  <div className="flex items-center gap-3 mb-4">
                     <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs text-nano-gold uppercase tracking-wider">
                        {doc.projectId}
                     </span>
                     <span className="text-gray-500 text-sm flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        {doc.filename}
                     </span>
                  </div>
                  
                  <div className="bg-black/40 border border-white/10 rounded-2xl p-8 backdrop-blur relative overflow-hidden transition-colors hover:border-nano-gold/20">
                     <div className="prose prose-invert prose-nano max-w-none">
                        {/* We limit the preview to avoid massive rendering lag for huge files */}
                        <Markdown>{doc.preview.length > 3000 ? doc.preview.slice(0, 3000) + '\n\n*(Content truncated for preview...)*' : doc.preview}</Markdown>
                     </div>
                     
                     <div className="mt-8 pt-4 border-t border-white/5 flex justify-end">
                        <Link href={`/project/${encodeURIComponent(doc.id)}`} className="text-sm text-nano-gold hover:text-white transition-colors flex items-center gap-2">
                           Open Full Document &rarr;
                        </Link>
                     </div>
                  </div>
               </div>
            ))}
         </div>

      </div>
    </div>
  );
}
