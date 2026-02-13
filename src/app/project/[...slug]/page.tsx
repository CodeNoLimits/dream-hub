import { getDreamTree } from '@/lib/filesystem';
import { DreamNode } from '@/lib/types';
import { notFound } from 'next/navigation';
import { AIChatWidget } from '@/components/AIChatWidget';
import { SpeechPlayer } from '@/components/SpeechPlayer';
import { ProjectCard } from '@/components/ProjectCard';
import { AnalyticsChart } from '@/components/AnalyticsChart';
import { ArrowLeft, FileText, Folder, Calendar, Database } from 'lucide-react';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import Markdown from 'react-markdown';

// Helper to find node by ID in the tree
function findNode(root: DreamNode, id: string): DreamNode | null {
  if (root.id === id) return root;
  if (root.children) {
    for (const child of root.children) {
      const found = findNode(child, id);
      if (found) return found;
    }
  }
  return null;
}

// Helper to read file content
function getFileContent(filePath: string): string {
  try {
    return fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    return 'Unable to read file content.';
  }
}

// Helper to calculate analytics
function getAnalyticsData(node: DreamNode) {
  const stats: Record<string, number> = {};
  
  function traverse(n: DreamNode) {
    if (n.type === 'file' && n.language) {
      stats[n.language] = (stats[n.language] || 0) + 1;
    } else if (n.type === 'file') {
       const ext = path.extname(n.name).toLowerCase() || 'Other';
       stats[ext] = (stats[ext] || 0) + 1;
    }
    if (n.children) {
      n.children.forEach(traverse);
    }
  }
  
  traverse(node);
  
  return Object.entries(stats)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5); // Top 5
}

interface PageProps {
  params: { slug: string[] };
}

export default async function ProjectPage({ params }: PageProps) {
  // Await params specifically (Next.js 15 requirement, good practice generally)
  const resolvedParams = await Promise.resolve(params);
  const id = decodeURIComponent(resolvedParams.slug[resolvedParams.slug.length - 1]);
  
  const rootTree = await getDreamTree();
  if (!rootTree) return notFound();

  const node = findNode(rootTree, id);
  if (!node) return notFound();

  const isFolder = node.type === 'directory';
  const content = !isFolder && node.size < 100000 ? getFileContent(node.path) : '';
  const analyticsData = getAnalyticsData(node);
  
  // Try to find README if it's a folder
  let readmeContent = '';
  if (isFolder && node.children) {
    const readmeNode = node.children.find(c => c.name.toLowerCase() === 'readme.md');
    if (readmeNode) {
        readmeContent = getFileContent(readmeNode.path);
    }
  }
  
  // Summary text for TTS
  const ttsText = isFolder 
    ? `Welcome to the ${node.name} project. This folder contains ${node.children?.length || 0} items. ${readmeContent ? 'It includes a Read Me documentation.' : ''}`
    : `Viewing file ${node.name}. Size: ${(node.size/1024).toFixed(1)} kilobytes.`;

  return (
    <div className="min-h-screen pb-20">
      {/* Header / Hero */}
      <div className="relative h-[40vh] bg-black border-b border-white/10 flex items-end">
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
         
         {/* Back Button */}
         <Link href="/" className="absolute top-8 left-8 p-3 rounded-full bg-white/5 hover:bg-nano-gold hover:text-black transition-colors z-20">
            <ArrowLeft className="w-6 h-6" />
         </Link>

         <div className="container mx-auto px-4 pb-12 relative z-10 flex items-end justify-between">
            <div>
               <div className="flex items-center gap-3 text-nano-gold mb-4">
                  {isFolder ? <Folder className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                  <span className="uppercase tracking-widest text-sm font-medium opacity-80">{isFolder ? 'Project Space' : 'Document Entity'}</span>
               </div>
               <h1 className="text-6xl font-serif text-white mb-4 animate-float">{node.name}</h1>
               <div className="flex items-center gap-6 text-gray-400 text-sm">
                  <span className="flex items-center gap-2"><Calendar className="w-4 h-4"/> {new Date(node.modifiedAt).toLocaleDateString()}</span>
                  <span className="flex items-center gap-2"><Database className="w-4 h-4"/> {(node.size / 1024).toFixed(2)} KB</span>
               </div>
            </div>
            
            <div className="flex gap-4">
               <SpeechPlayer text={ttsText + (readmeContent.slice(0, 500))} />
            </div>
         </div>
      </div>

      <div className="container mx-auto px-4 py-12">
         {/* Main Content Area */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Col: Content / List */}
            <div className="lg:col-span-2 space-y-12">
               
               {/* Clean Markdown View */}
               {(readmeContent || (!isFolder && content)) && (
                   <div className="prose prose-invert prose-nano max-w-none bg-white/5 p-8 rounded-2xl border border-white/5">
                      <Markdown>{isFolder ? readmeContent : content}</Markdown>
                   </div>
               )}

               {/* File List if Folder */}
               {isFolder && node.children && (
                  <div>
                    <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-3">
                        <span className="w-8 h-[1px] bg-nano-gold block" />
                        Project Contents
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {node.children.map((child, idx) => (
                            <ProjectCard key={child.path} node={child} index={idx} />
                        ))}
                    </div>
                  </div>
               )}
            </div>

            {/* Right Col: Analytics / Metadata */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur">
                   <h3 className="text-nano-gold font-serif text-xl mb-4">Intel</h3>
                   <div className="space-y-4 text-sm text-gray-400">
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>Type</span>
                        <span className="text-white">{node.type}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>Language</span>
                        <span className="text-white">{node.language || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>Path</span>
                        <span className="text-white truncate max-w-[200px]" title={node.path}>{node.path}</span>
                      </div>
                   </div>
                </div>

                {/* Analytics Graph */}
                <div className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur h-72 flex flex-col relative overflow-hidden group">
                    <h3 className="text-nano-gold font-serif text-xl mb-2 z-10">Code DNA</h3>
                    <div className="flex-1 w-full relative z-10">
                        <AnalyticsChart data={analyticsData} />
                    </div>
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-nano-gold/5 group-hover:bg-nano-gold/10 transition-colors pointer-events-none" />
                </div>
            </div>

         </div>
      </div>

      <AIChatWidget projectId={node.name} />
    </div>
  );
}
