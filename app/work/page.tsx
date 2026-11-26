import type { Metadata } from 'next';
import WorkView from '@/components/WorkView';

export const metadata: Metadata = {
  title: 'Work — Kestrel Studio',
  description:
    'Selected case studies across Next.js web platforms, design systems, and headless commerce storefronts.',
};

export default function WorkPage() {
  return <WorkView />;
}
