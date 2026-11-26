'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PROCESS_STAGES, SERVICE_DISCIPLINES, type ServiceDiscipline } from '@/lib/studio-data';

type ComplexityTier = {
  id: 'mvp' | 'production' | 'enterprise';
  label: string;
  description: string;
  weekMultiplier: number;
  costMultiplier: number;
};

const COMPLEXITY_TIERS: ComplexityTier[] = [
  {
    id: 'mvp',
    label: 'Focused Launch',
    description: 'Core user flows, single region, fast market validation',
    weekMultiplier: 0.75,
    costMultiplier: 0.75,
  },
  {
    id: 'production',
    label: 'Production Platform',
    description: 'Full feature scope, CMS/API integrations, automated QA',
    weekMultiplier: 1,
    costMultiplier: 1,
  },
  {
    id: 'enterprise',
    label: 'Multi-Region Scale',
    description: 'Multi-tenant RBAC, localization, custom ERP/SSO workflows',
    weekMultiplier: 1.45,
    costMultiplier: 1.55,
  },
];

const ADD_ONS = [
  { id: 'cms', label: 'Headless CMS & Live Preview', weeks: 1, costK: 5 },
  { id: 'auth', label: 'Role-Based Auth & Stripe Billing', weeks: 2, costK: 9 },
  { id: 'e2e', label: 'Playwright E2E & Perf CI Gate', weeks: 1, costK: 4 },
];

export default function ServicesView() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get('discipline') as ServiceDiscipline['id'] | null;

  const validInitial = SERVICE_DISCIPLINES.some((d) => d.id === initialParam)
    ? (initialParam as ServiceDiscipline['id'])
    : 'web-apps';

  const [activeDisciplineId, setActiveDisciplineId] =
    useState<ServiceDiscipline['id']>(validInitial);
  const [tierId, setTierId] = useState<ComplexityTier['id']>('production');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['e2e']);

  const activeDiscipline = useMemo(
    () =>
      SERVICE_DISCIPLINES.find((item) => item.id === activeDisciplineId) ?? SERVICE_DISCIPLINES[0],
    [activeDisciplineId]
  );

  const activeTier = useMemo(
    () => COMPLEXITY_TIERS.find((t) => t.id === tierId) ?? COMPLEXITY_TIERS[1],
    [tierId]
  );

  const estimation = useMemo(() => {
    const addOnWeeks = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
      (sum, a) => sum + a.weeks,
      0
    );
    const addOnCost = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
      (sum, a) => sum + a.costK,
      0
    );

    const minWeeks = Math.max(2, Math.round(activeDiscipline.baseWeeks * activeTier.weekMultiplier) + addOnWeeks);
    const maxWeeks = minWeeks + 2;

    const minCost = Math.round(activeDiscipline.baseCostK * activeTier.costMultiplier + addOnCost);
    const maxCost = Math.round(minCost * 1.2);

    const teamMakeup =
      tierId === 'enterprise'
        ? '1 Tech Lead · 2 Senior Full-Stack · 1 Design Systems Engineer'
        : tierId === 'production'
        ? '1 Tech Lead · 1 Senior Frontend · 1 Product Designer'
        : '1 Senior Full-Stack · 1 Product Designer';

    return { minWeeks, maxWeeks, minCost, maxCost, teamMakeup };
  }, [activeDiscipline, activeTier, selectedAddOns, tierId]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const contactHref = `/contact?discipline=${encodeURIComponent(
    activeDiscipline.title
  )}&tier=${encodeURIComponent(activeTier.label)}&estimate=${encodeURIComponent(
    `$${estimation.minCost}k–$${estimation.maxCost}k (${estimation.minWeeks}–${estimation.maxWeeks} weeks)`
  )}`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-20">
      {/* Page Header */}
      <section className="space-y-4 border-b border-slate-200 pb-10">
        <p className="text-sm font-medium text-slate-500">
          Services & Capabilities · Zurich & London Engineering Practice
        </p>
        <h1
          className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] max-w-3xl text-balance"
          style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
        >
          Four engineering disciplines. One senior team.
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
          We structure engagements around fixed two-week sprints, transparent architectural specs,
          and measurable performance outcomes.
        </p>
      </section>

      {/* Interactive Discipline Explorer */}
      <section aria-labelledby="discipline-explorer-heading" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2
            id="discipline-explorer-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900"
          >
            Discipline Specifications
          </h2>

          <div
            role="tablist"
            aria-label="Engineering disciplines"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          >
            {SERVICE_DISCIPLINES.map((discipline) => {
              const isSelected = discipline.id === activeDisciplineId;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDisciplineId(discipline.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {discipline.index} {discipline.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeDiscipline.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>Typical Timeline: {activeDiscipline.typicalTimeline}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                Starting at {activeDiscipline.startingBudget}
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {activeDiscipline.index} {activeDiscipline.title}
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">{activeDiscipline.summary}</p>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {activeDiscipline.outcome}
            </p>
            <div className="pt-2">
              <p className="text-xs font-semibold tracking-wide text-slate-500 mb-2">
                Primary Technology Stack
              </p>
              <p className="text-sm text-slate-700 font-medium">
                {activeDiscipline.stack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900">Included Deliverables</h4>
            <ul className="space-y-3">
              {activeDiscipline.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                  <Check className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* Interactive Scope & Budget Estimator */}
      <section
        aria-labelledby="estimator-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8"
      >
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <h2
            id="estimator-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            Interactive Sprint & Scope Estimator
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Configure your target architecture below to preview an indicative sprint schedule and
            investment range, then carry your scope directly into our project brief.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Complexity Tier */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">
                1. Platform Complexity ({activeDiscipline.shortTitle})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {COMPLEXITY_TIERS.map((tier) => {
                  const active = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      aria-pressed={active}
                      className={`text-left p-4 rounded-lg border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                        active
                          ? 'border-[#1E40AF] bg-blue-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="text-sm font-semibold text-slate-900">{tier.label}</p>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {tier.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Optional Modules */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">2. Optional Engineering Modules</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ADD_ONS.map((addon) => {
                  const checked = selectedAddOns.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      aria-pressed={checked}
                      className={`text-left p-4 rounded-lg border transition-colors duration-150 flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                        checked
                          ? 'border-[#1E40AF] bg-blue-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className="text-sm font-medium text-slate-900">{addon.label}</span>
                      <span className="font-mono-tabular text-xs text-slate-500">
                        +{addon.weeks}w · +${addon.costK}k
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Estimation Readout */}
          <div className="lg:col-span-5 bg-[#F8F9FA] border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">Indicative Investment Range</p>
                <p className="font-mono-tabular text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                  ${estimation.minCost}k – ${estimation.maxCost}k
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <p className="text-xs text-slate-500">Estimated Delivery</p>
                  <p className="font-mono-tabular text-lg font-semibold text-slate-900 mt-0.5">
                    {estimation.minWeeks}–{estimation.maxWeeks} Weeks
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Selected Tier</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{activeTier.label}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-1">
                <p className="text-xs text-slate-500">Assigned Squad</p>
                <p className="text-sm text-slate-700 font-medium">{estimation.teamMakeup}</p>
              </div>
            </div>

            <Link
              href={contactHref}
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            >
              <span>Carry Scope to Contact Form</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4-Step Delivery Process */}
      <section aria-labelledby="process-heading" className="space-y-8">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <h2
            id="process-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            How every sprint moves to production
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Predictable weekly cadence with working staging builds from week two onward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STAGES.map((stage) => (
            <article
              key={stage.index}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="font-mono-tabular text-xs text-slate-500">{stage.duration}</p>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {stage.index} {stage.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{stage.description}</p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500">Key Output</p>
                <p className="text-xs font-medium text-slate-800 mt-1">{stage.artifact}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
