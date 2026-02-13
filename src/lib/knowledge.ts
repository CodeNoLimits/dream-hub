import { DreamNode } from './types';
import fs from 'fs';

export interface MarkdownDoc {
  id: string;
  projectId: string; // The folder name it belongs to
  filename: string;
  path: string;
  preview: string;
}

export async function getAllMarkdownFiles(root: DreamNode): Promise<MarkdownDoc[]> {
  const docs: MarkdownDoc[] = [];

  function traverse(node: DreamNode, currentProject: string) {
    // If we hit a top-level folder (under root), that's a "Project"
    let project = currentProject;
    if (currentProject === '' && node.type === 'directory') {
       project = node.name;
    }

    if (node.type === 'file' && node.name.toLowerCase().endsWith('.md')) {
      try {
        const content = fs.readFileSync(node.path, 'utf-8');
        docs.push({
          id: node.id,
          projectId: project || 'Root',
          filename: node.name,
          path: node.path,
          preview: content // We might want to truncate this for list views, but for now we keep full
        });
      } catch (e) {
        // ignore read errors
      }
    }

    if (node.children) {
      node.children.forEach(child => traverse(child, project));
    }
  }

  // Skip root itself, start traversing children
  if (root.children) {
    root.children.forEach(child => traverse(child, ''));
  }

  return docs;
}
