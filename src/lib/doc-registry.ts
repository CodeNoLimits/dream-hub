import path from 'path';
import fs from 'fs';

export interface DocEntry {
  slug: string;
  filename: string;
  title: string;
  subtitle: string;
  type: 'investor' | 'research' | 'architecture' | 'handover' | 'audit' | 'executive' | 'checklist' | 'guide' | 'onboarding';
  accentColor: string; // tailwind color class
  icon: string; // lucide icon name
  description: string;
}

export const DOC_REGISTRY: DocEntry[] = [
  {
    slug: 'deepthink-fundraising',
    filename: 'DEEPTHINK_FUNDRAISING_STRATEGY.md',
    title: 'Deep-Think Fundraising Strategy',
    subtitle: 'Market Research & Investor Intelligence',
    type: 'investor',
    accentColor: '#22c55e',
    icon: 'TrendingUp',
    description: '342-line comprehensive fundraising strategy covering Israel-France tax treaties, African AI consulting, Israeli VC landscape, and a 90-day action plan.'
  },
  {
    slug: 'research-ai-automation',
    filename: 'RESEARCH_AI_AUTOMATION_2026.md',
    title: 'AI & Automation Research 2026',
    subtitle: 'Tools, Frameworks & Opportunities',
    type: 'research',
    accentColor: '#8b5cf6',
    icon: 'Cpu',
    description: '432-line deep research on OpenClaw, Agent Zero, Kimi K2.5, DictaLM Hebrew NLP, MCP servers, and free-tier automation tools.'
  },
  {
    slug: 'architecture',
    filename: 'ARCHITECTURE.md',
    title: 'Architecture Complete',
    subtitle: '10 Projects × 1,000+ Files',
    type: 'architecture',
    accentColor: '#f59e0b',
    icon: 'Layers',
    description: 'Full infrastructure architecture with file counts, tech stacks, funding pipeline diagrams, and agent status tracking.'
  },
  {
    slug: 'master-handover',
    filename: 'MASTER-HANDOVER.md',
    title: 'Master Handover Document',
    subtitle: 'Complete Claude Code Handover',
    type: 'handover',
    accentColor: '#ef4444',
    icon: 'FileText',
    description: 'The definitive handover: 10 project architectures with folder trees, credentials map, tech stack, and quick start guide.'
  },
  {
    slug: 'sync-report',
    filename: 'SYNC_REPORT.md',
    title: 'Sync Report',
    subtitle: 'MASTER-HANDOVER vs ARCHITECTURE vs HANDOVER_CLAUDE_CODE',
    type: 'audit',
    accentColor: '#06b6d4',
    icon: 'GitCompare',
    description: '511-line cross-reference audit identifying critical discrepancies between the three handover documents and actual repo state.'
  },
  {
    slug: 'sync-executive-summary',
    filename: 'SYNC_EXECUTIVE_SUMMARY.md',
    title: 'Executive Summary',
    subtitle: 'Handover Docs Sync Analysis',
    type: 'executive',
    accentColor: '#d946ef',
    icon: 'BarChart3',
    description: 'High-level overview of 3 critical errors found in handover documentation with recommended fixes and priority action list.'
  },
  {
    slug: 'critical-fixes',
    filename: 'CRITICAL_FIXES_NEEDED.md',
    title: 'Critical Fixes Needed',
    subtitle: '3 Blocking Issues + Fix Checklist',
    type: 'checklist',
    accentColor: '#f43f5e',
    icon: 'AlertTriangle',
    description: 'Actionable fix checklist with exact line numbers for GitHub URL, Keren status, and file count discrepancies.'
  },
  {
    slug: 'handover-claude-code',
    filename: 'HANDOVER_CLAUDE_CODE.md',
    title: 'Handover → Claude Code',
    subtitle: 'Terminal Workflows & Rules',
    type: 'guide',
    accentColor: '#14b8a6',
    icon: 'Terminal',
    description: 'Practical bash workflows for working on client projects, automating tasks, raising funds, and generating cash.'
  },
  {
    slug: 'start-here',
    filename: 'START_HERE_SYNC_ANALYSIS.md',
    title: 'Start Here',
    subtitle: 'Sync Analysis Results',
    type: 'onboarding',
    accentColor: '#3b82f6',
    icon: 'Rocket',
    description: '30-second summary of blocking errors with step-by-step fix workflow and document comparison matrix.'
  }
];

// On Vercel, files are in ./content/. Locally, we also use ./content/ (copied from parent).
const ROOT_PATH = path.resolve(process.cwd(), 'content');

export function getDocContent(slug: string): { entry: DocEntry; content: string } | null {
  const entry = DOC_REGISTRY.find(d => d.slug === slug);
  if (!entry) return null;

  const filePath = path.join(ROOT_PATH, entry.filename);
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return { entry, content };
  } catch {
    return null;
  }
}

export function getDocBySlug(slug: string): DocEntry | undefined {
  return DOC_REGISTRY.find(d => d.slug === slug);
}
