import { DOC_REGISTRY, getDocContent } from '@/lib/doc-registry';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Markdown from 'react-markdown';
import { ArrowLeft, Clock, Hash, BookOpen } from 'lucide-react';
import { AIChatWidget } from '@/components/AIChatWidget';
import { GeminiTTSPlayer } from '@/components/GeminiTTSPlayer';

export const dynamic = 'force-dynamic';

// Generate static params for all docs
export async function generateStaticParams() {
  return DOC_REGISTRY.map(doc => ({ slug: doc.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;
  const result = getDocContent(slug);
  if (!result) return notFound();

  const { entry, content } = result;

  // Extract stats from content
  const wordCount = content.split(/\s+/).length;
  const lineCount = content.split('\n').length;
  const tableCount = (content.match(/\|.*\|/g) || []).length;
  const headingCount = (content.match(/^#{1,6}\s/gm) || []).length;
  const readTime = Math.ceil(wordCount / 200);

  // Extract headings for TOC
  const headings = (content.match(/^#{1,3}\s.+$/gm) || []).map(h => {
    const level = h.match(/^(#+)/)?.[1].length || 1;
    const text = h.replace(/^#+\s/, '');
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    return { level, text, id };
  });

  // Generate summary for TTS (first 500 chars of content, cleaned of markdown)
  const cleanText = content
    .replace(/[#*`|>\-\[\]()]/g, '')
    .replace(/\n{2,}/g, '. ')
    .replace(/\n/g, ' ')
    .slice(0, 800);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-white/10">
        {/* Accent gradient */}
        <div 
          className="absolute inset-0 opacity-10" 
          style={{ background: `radial-gradient(ellipse at 30% 50%, ${entry.accentColor}, transparent 70%)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />

        <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Hub
          </Link>

          <div className="flex items-start gap-3 mb-3">
            <span 
              className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border"
              style={{ color: entry.accentColor, borderColor: entry.accentColor + '40', backgroundColor: entry.accentColor + '10' }}
            >
              {entry.type}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-white mb-4 leading-tight">{entry.title}</h1>
          <p className="text-xl text-gray-400 max-w-2xl mb-8">{entry.subtitle}</p>
          <p className="text-gray-500 max-w-3xl text-sm leading-relaxed">{entry.description}</p>

          {/* Stats Bar */}
          <div className="flex flex-wrap items-center gap-6 mt-8 text-sm text-gray-500">
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {readTime} min read</span>
            <span className="flex items-center gap-2"><Hash className="w-4 h-4" /> {lineCount} lines</span>
            <span className="flex items-center gap-2"><BookOpen className="w-4 h-4" /> {headingCount} sections</span>
            {tableCount > 5 && <span className="flex items-center gap-2">📊 {Math.floor(tableCount / 3)} tables</span>}
          </div>
          
          {/* TTS Player */}
          <div className="mt-6">
            <GeminiTTSPlayer text={cleanText} accentColor={entry.accentColor} />
          </div>
        </div>
      </div>

      {/* Content + Sidebar */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

          {/* TOC Sidebar */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="sticky top-8">
              <h3 className="text-nano-gold font-serif text-lg mb-4">Contents</h3>
              <nav className="space-y-1 max-h-[70vh] overflow-y-auto pr-2">
                {headings.map((h, i) => (
                  <a
                    key={i}
                    href={`#${h.id}`}
                    className="block text-sm text-gray-500 hover:text-white transition-colors py-1 border-l-2 border-white/5 hover:border-nano-gold/50"
                    style={{ paddingLeft: `${(h.level - 1) * 12 + 12}px` }}
                  >
                    {h.text.length > 40 ? h.text.slice(0, 40) + '…' : h.text}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <article className="prose prose-invert prose-nano max-w-none 
              bg-black/30 border border-white/5 rounded-2xl p-8 md:p-12 backdrop-blur-sm
              prose-headings:scroll-mt-20
              prose-h1:text-4xl prose-h1:font-serif prose-h1:text-white
              prose-h2:text-2xl prose-h2:font-serif prose-h2:text-white prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-3 prose-h2:mb-6
              prose-h3:text-xl prose-h3:text-gray-200
              prose-table:border-collapse prose-table:w-full
              prose-th:bg-white/5 prose-th:text-nano-gold prose-th:border prose-th:border-white/10 prose-th:px-4 prose-th:py-2 prose-th:text-left prose-th:text-sm
              prose-td:border prose-td:border-white/10 prose-td:px-4 prose-td:py-2 prose-td:text-sm
              prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-nano-gold prose-code:text-sm
              prose-pre:bg-black/60 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl
              prose-a:text-nano-gold prose-a:no-underline hover:prose-a:underline
              prose-strong:text-white
              prose-blockquote:border-l-nano-gold prose-blockquote:bg-white/5 prose-blockquote:rounded-r-lg prose-blockquote:py-2 prose-blockquote:px-4
              prose-li:marker:text-nano-gold
              prose-hr:border-white/10
            ">
              <Markdown
                components={{
                  h2: ({ children, ...props }) => {
                    const text = String(children);
                    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
                    return <h2 id={id} {...props}>{children}</h2>;
                  },
                  h3: ({ children, ...props }) => {
                    const text = String(children);
                    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
                    return <h3 id={id} {...props}>{children}</h3>;
                  },
                }}
              >{content}</Markdown>
            </article>
          </div>

        </div>
      </div>

      {/* AI Chat */}
      <AIChatWidget projectId={entry.slug} contextContent={content.slice(0, 4000)} />
    </div>
  );
}
