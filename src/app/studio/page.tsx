import { VisualStudio } from '@/components/VisualStudio';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Visual Studio | Dream Hub',
  description: 'AI image generation powered by Imagen 3 and Gemini.',
};

export default function StudioPage() {
  return (
    <div className="min-h-screen">
      <VisualStudio />
    </div>
  );
}
