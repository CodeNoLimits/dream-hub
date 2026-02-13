import path from 'path';
import fs from 'fs';
import { DOC_REGISTRY, type DocEntry } from './doc-registry';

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
