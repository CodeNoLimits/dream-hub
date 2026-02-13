import { SonicLab } from '@/components/SonicLab';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sonic Lab | Dream Hub',
  description: 'Neural text-to-speech synthesis with multi-voice selection.',
};

export default function VoicePage() {
  return (
    <div className="min-h-screen">
      <SonicLab />
    </div>
  );
}
