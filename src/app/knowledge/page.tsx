import { getDreamTree } from '@/lib/filesystem';
import { getAllMarkdownFiles } from '@/lib/knowledge';
import { ArrowLeft, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { KnowledgeSearch } from '@/components/KnowledgeSearch';

export const dynamic = 'force-dynamic';

export default async function KnowledgeBase() {
  const rootTree = await getDreamTree();
  if (!rootTree) return <div>Error loading knowledge base.</div>;

  const docs = await getAllMarkdownFiles(rootTree);

  const clientDocs = docs.map(d => ({
    id: d.id,
    projectId: d.projectId,
    filename: d.filename,
    preview: d.preview,
  }));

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
              <BookOpen className="w-4 h-4" />
              {docs.length} Knowledge Artifacts
            </div>
          </div>

          <h1 className="text-5xl font-serif text-white mb-4">Global Knowledge Base</h1>
          <p className="text-xl text-gray-400 max-w-2xl">
            Aggregated intelligence from all projects.
            <br/>Readable, Searchable, Human-Centric.
          </p>
        </div>
      </div>

      {/* Search + Content - OUTSIDE the sticky header */}
      <KnowledgeSearch docs={clientDocs} />
    </div>
  );
}
