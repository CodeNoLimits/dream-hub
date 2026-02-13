export type DreamNodeType = 'file' | 'directory';

export interface DreamNode {
  id: string;          // Unique path hash or slug
  name: string;        // "barukh-sagit"
  path: string;        // "desktop/claude web projects/barukh-sagit"
  type: DreamNodeType;
  size: number;        // in bytes
  modifiedAt: string;  // ISO date
  children?: DreamNode[];
  
  // Metadata extracted or generated
  description?: string; // from README or AI
  language?: string;    // "typescript", "python", etc.
  coverImage?: string;  // Path to Nano Banana asset
}
