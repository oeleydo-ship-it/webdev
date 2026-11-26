'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import ResilientImage from '@/components/ResilientImage';
import { CASE_STUDIES, type CaseStudy } from '@/lib/studio-data';

type FilterCategory = 'All Work' | CaseStudy['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All Work',
  'Web Platforms',
  'Design Systems',
  'Commerce',
];

export default function WorkView() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All Work');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filteredStudies = useMemo(() => {
    if (activeCategory === 'All Work') return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedStudy) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedStudy(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStudy]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-14">
      {/* Page Header & Filter Controls */}
      <section className="space-y-8 border-b border-slate-200 pb-10">
        <div className="space-y-4">
          <p className="text-sm font-medium text-slate-500">
            Selected Work · Production Web Launches (2025–2026)
          </p>
          <h1
            className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] max-w-3xl text-balance"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
          >
            Client platforms measured by speed and business impact.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Inspect the technical architecture, trade-offs, and quantified before-and-after metrics
            behind our recent launches.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-slate-500 font-mono-tabular">
            Showing {filteredStudies.length}{' '}
            {filteredStudies.length === 1 ? 'case study' : 'case studies'}
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section aria-label="Case studies" className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredStudies.map((study) => (
          <motion.article
            key={study.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative w-full aspect-[4/3] bg-slate-100 border-b border-slate-200">
                <ResilientImage
                  assetKey={study.imageKey}
                  alt={study.imageAlt}
                  fallbackTitle={study.title}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{study.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.year}</span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {study.title}
                </h2>

                <p className="text-sm font-semibold text-[#1E40AF]">{study.headlineMetric}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{study.summary}</p>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6 sm:pb-8 space-y-5">
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                {study.metrics.map((metric) => (
                  <div key={metric.label} className="space-y-0.5">
                    <p className="font-mono-tabular text-base sm:text-lg font-semibold text-slate-900">
                      {metric.value}
                    </p>
                    <p className="text-xs text-slate-500">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-500 truncate">{study.stack.join(' · ')}</p>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <span>Inspect Breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      {/* Interactive Case Study Breakdown Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSelectedStudy(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-xl"
            >
              <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 truncate">
                    {selectedStudy.client} · {selectedStudy.category} · {selectedStudy.year}
                  </p>
                  <h2
                    id="modal-study-title"
                    className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate"
                  >
                    {selectedStudy.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  aria-label="Close case study breakdown"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <ResilientImage
                    assetKey={selectedStudy.imageKey}
                    alt={selectedStudy.imageAlt}
                    fallbackTitle={selectedStudy.title}
                    sizes="(max-width: 768px) 100vw, 720px"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-[#F8F9FA] border border-slate-200 rounded-xl">
                  {selectedStudy.metrics.map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                        {metric.value}
                      </p>
                      <p className="text-xs text-slate-600">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">The Bottleneck</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedStudy.challenge}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Architectural Solution
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedStudy.architecture}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500">Production Stack</p>
                    <p className="text-sm font-medium text-slate-800">
                      {selectedStudy.stack.join(' · ')}
                    </p>
                  </div>

                  <Link
                    href={`/contact?discipline=${encodeURIComponent(selectedStudy.category)}`}
                    onClick={() => setSelectedStudy(null)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Discuss a Similar Build</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
