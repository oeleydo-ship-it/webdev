import { Suspense } from 'react';
import type { Metadata } from 'next';
import ContactView from '@/components/ContactView';

export const metadata: Metadata = {
  title: 'Contact — Kestrel Studio',
  description:
    'Start a web development project or schedule a technical discovery call with Kestrel Studio.',
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm text-slate-500">
          Loading project brief form…
        </div>
      }
    >
      <ContactView />
    </Suspense>
  );
}
