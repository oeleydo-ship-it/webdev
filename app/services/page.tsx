import { Suspense } from 'react';
import type { Metadata } from 'next';
import ServicesView from '@/components/ServicesView';

export const metadata: Metadata = {
  title: 'Services — Kestrel Studio',
  description:
    'Explore full-stack Next.js applications, design systems, headless commerce, and Core Web Vitals optimization.',
};

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm text-slate-500">
          Loading services and scope estimator…
        </div>
      }
    >
      <ServicesView />
    </Suspense>
  );
}
