import { DreamArchitect } from '@/components/DreamArchitect';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dream Architect | Dream Hub',
  description: 'AI-powered project blueprint generator. Describe an idea, get a full technical plan.',
};

export default function LabPage() {
  return (
    <div className="min-h-screen py-8">
      <DreamArchitect />
    </div>
  );
}
