'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import ResilientImage from '@/components/ResilientImage';
import {
  CASE_STUDIES,
  SERVICE_DISCIPLINES,
  STUDIO_BENCHMARKS,
  TESTIMONIALS,
} from '@/lib/studio-data';

export default function HomeShowcase() {
  const featuredWork = CASE_STUDIES.slice(0, 2);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-20">
      {/* Section 1: Hero Proposition Split */}
      <section aria-labelledby="hero-heading" className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
            <div className="space-y-5">
              <p className="text-sm font-medium text-slate-500">
                Zurich & London · Independent Web Engineering Studio
              </p>
              <h1
                id="hero-heading"
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Web engineering built for speed, clarity, and scale.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                We partner with product leaders and ambitious brands to design and ship custom
                Next.js applications, accessible design systems, and headless storefronts.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                <span>Schedule Discovery Call</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-2"
              >
                <span>Inspect Case Studies</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                assetKey="hero_studio"
                alt="Kestrel Studio engineers reviewing web architecture layouts in the Zurich workspace"
                fallbackTitle="Kestrel Studio Engineering Workspace"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Benchmark Strip below Hero Split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {STUDIO_BENCHMARKS.map((item) => (
            <div key={item.label} className="p-5 sm:p-6 space-y-1.5">
              <p className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-slate-900">{item.label}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{item.context}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Core Engineering Capabilities (Asymmetric Bento) */}
      <section aria-labelledby="capabilities-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <h2
              id="capabilities-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance"
            >
              Four core disciplines, shipped by senior engineers.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              No handoffs between disconnected agencies. The engineers who architect your data
              model write the production React components.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open Scope Estimator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_DISCIPLINES.map((service, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`${
                  isWide ? 'md:col-span-2' : 'md:col-span-1'
                } bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                    <span>{service.typicalTimeline}</span>
                    <span className="font-mono-tabular">From {service.startingBudget}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 tracking-tight">
                    {service.index} {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed pt-1">{service.outcome}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    {service.stack.join(' · ')}
                  </p>
                  <Link
                    href={`/services?discipline=${service.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Explore Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Proof of Impact & Attributable Testimonials */}
      <section aria-labelledby="proof-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <h2
              id="proof-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance"
            >
              Verified outcomes in production.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Every engagement is benchmarked against latency, conversion, or engineering velocity
              before and after launch.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View All 4 Case Studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredWork.map((study, index) => {
            const matchingTestimonial = TESTIMONIALS[index];
            return (
              <div key={study.id} className="space-y-6">
                <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                  <div className="relative w-full aspect-[4/3] bg-slate-100 border-b border-slate-200">
                    <ResilientImage
                      assetKey={study.imageKey}
                      alt={study.imageAlt}
                      fallbackTitle={study.title}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{study.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.year}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                      {study.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#1E40AF]">{study.headlineMetric}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{study.summary}</p>
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                      {study.metrics.map((metric) => (
                        <div key={metric.label} className="space-y-0.5">
                          <p className="font-mono-tabular text-lg font-semibold text-slate-900">
                            {metric.value}
                          </p>
                          <p className="text-xs text-slate-500">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                {matchingTestimonial && (
                  <blockquote className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      “{matchingTestimonial.quote}”
                    </p>
                    <footer className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-semibold text-slate-900">
                          {matchingTestimonial.author}
                        </span>
                        <span className="text-slate-500">
                          {' '}
                          · {matchingTestimonial.role}, {matchingTestimonial.organization}
                        </span>
                      </div>
                      <span className="text-slate-500 font-medium">
                        {matchingTestimonial.outcomeSummary}
                      </span>
                    </footer>
                  </blockquote>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Conversion Callout */}
      <section
        aria-labelledby="cta-heading"
        className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
      >
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-slate-300">
            Q1 & Q2 Sprint Availability
          </p>
          <h2
            id="cta-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-white text-balance"
          >
            Planning a new web platform or frontend rebuild?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Share your timeline and architecture goals. We respond within one business day with a
            proposed sprint plan and technical assessment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-slate-900 bg-white rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Estimate Scope</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
