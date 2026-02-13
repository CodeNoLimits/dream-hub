import fs from 'fs';
import path from 'path';
import { DreamNode } from './types';

// On Vercel: use bundled content/ dir. Locally: try parent dir first for full project scanning, fallback to content/
const CONTENT_PATH = path.resolve(process.cwd(), 'content');
const PARENT_PATH = path.resolve(process.cwd(), '..');

function getRootPath(): string {
  try {
    // In local dev, parent dir has all projects
    if (fs.existsSync(path.join(PARENT_PATH, 'ARCHITECTURE.md'))) {
      return PARENT_PATH;
    }
  } catch {}
  return CONTENT_PATH;
}

const ROOT_PATH = getRootPath();

export async function getDreamTree(dirPath: string = ROOT_PATH): Promise<DreamNode | null> {
  try {
    const stats = fs.statSync(dirPath);
    const name = path.basename(dirPath);
    
    // Ignore dotfiles and node_modules for sanity
    if (name.startsWith('.') || name === 'node_modules' || name === '.git' || name === '.next') {
      return null;
    }

    const node: DreamNode = {
      id: Buffer.from(dirPath).toString('base64'),
      name,
      path: dirPath,
      type: stats.isDirectory() ? 'directory' : 'file',
      size: stats.size,
      modifiedAt: stats.mtime.toISOString(),
      language: getLanguage(name)
    };

    if (stats.isDirectory()) {
      const children = fs.readdirSync(dirPath);
      const childNodes = await Promise.all(
        children.map(child => getDreamTree(path.join(dirPath, child)))
      );
      // Filter nulls and sort (folders first)
      node.children = childNodes
        .filter((n): n is DreamNode => n !== null)
        .sort((a, b) => {
          if (a.type === b.type) return a.name.localeCompare(b.name);
          return a.type === 'directory' ? -1 : 1;
        });
    }

    return node;
  } catch (error) {
    console.error(`Error scanning ${dirPath}:`, error);
    return null;
  }
}

function getLanguage(filename: string): string | undefined {
  const ext = path.extname(filename).toLowerCase();
  const map: Record<string, string> = {
    '.ts': 'TypeScript',
    '.tsx': 'React/TS',
    '.js': 'JavaScript',
    '.jsx': 'React/JS',
    '.css': 'CSS',
    '.html': 'HTML',
    '.json': 'JSON',
    '.md': 'Markdown',
    '.py': 'Python',
    '.go': 'Go'
  };
  return map[ext];
}
