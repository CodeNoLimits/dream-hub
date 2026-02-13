'use client';

import { useState, useMemo } from 'react';
import { Search, FileText, X } from 'lucide-react';
import Markdown from 'react-markdown';

interface KnowledgeDoc {
  id: string;
  projectId: string;
  filename: string;
  preview: string;
}

export function KnowledgeSearch({ docs }: { docs: KnowledgeDoc[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return docs;
    const q = query.toLowerCase();
    return docs.filter(
      d =>
        d.filename.toLowerCase().includes(q) ||
        d.projectId.toLowerCase().includes(q) ||
        d.preview.toLowerCase().includes(q)
    );
  }, [docs, query]);

  const projects = useMemo(() => {
    return Array.from(new Set(filtered.map(d => d.projectId)));
  }, [filtered]);

  return (
    <>
      {/* Sticky Search Bar */}
      <div className="sticky top-16 z-30 bg-black/80 backdrop-blur-xl border-b border-white/10 py-4">
        <div className="container mx-auto px-4">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search across all documentation..."
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-24 text-white placeholder:text-gray-600 focus:outline-none focus:border-nano-gold/50 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-20 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-mono">
              {filtered.length}/{docs.length}
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-36">
            <h3 className="text-nano-gold font-serif text-lg mb-4">Sources</h3>
            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
              {projects.map(project => (
                <div key={project}>
                  <div className="text-sm font-medium text-gray-300 mb-1">
                    {project}
                  </div>
                  <div className="pl-3 border-l border-white/10 space-y-1">
                    {filtered.filter(d => d.projectId === project).map(doc => (
                      <a key={doc.id} href={`#${doc.id}`} className="block text-xs text-gray-500 hover:text-nano-gold transition-colors truncate">
                        {doc.filename}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Stream */}
        <div className="lg:col-span-3 space-y-16">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p className="text-lg">No documents match &quot;{query}&quot;</p>
              <p className="text-sm mt-2">Try a different search term</p>
            </div>
          ) : (
            filtered.map((doc) => (
              <div key={doc.id} id={doc.id} className="scroll-mt-40">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs text-nano-gold uppercase tracking-wider">
                    {doc.projectId}
                  </span>
                  <span className="text-gray-500 text-sm flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    {doc.filename}
                  </span>
                </div>

                <div className="bg-black/40 border border-white/[0.06] rounded-2xl p-8 backdrop-blur relative overflow-hidden transition-colors hover:border-nano-gold/20">
                  <div className="prose prose-invert prose-nano max-w-none prose-p:text-gray-300 prose-headings:text-white prose-a:text-nano-gold prose-code:text-nano-gold prose-code:bg-white/10 prose-code:px-1 prose-code:rounded">
                    <Markdown>{doc.preview.length > 3000 ? doc.preview.slice(0, 3000) + '\n\n*(Content truncated...)*' : doc.preview}</Markdown>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
