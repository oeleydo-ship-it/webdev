'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, ChevronDown, RotateCcw } from 'lucide-react';
import { SERVICE_DISCIPLINES, STUDIO_FAQS } from '@/lib/studio-data';

interface FormErrors {
  fullName?: string;
  email?: string;
  brief?: string;
}

interface SubmittedPayload {
  fullName: string;
  email: string;
  company: string;
  discipline: string;
  budget: string;
  brief: string;
  referenceCode: string;
}

const BUDGET_OPTIONS = ['$15k – $30k', '$30k – $60k', '$60k – $120k', '$120k+'];

export default function ContactView() {
  const searchParams = useSearchParams();
  const initialDiscipline = searchParams.get('discipline') || SERVICE_DISCIPLINES[0].title;
  const initialTier = searchParams.get('tier');
  const initialEstimate = searchParams.get('estimate');

  const [showEstimatorContext, setShowEstimatorContext] = useState(
    Boolean(initialTier && initialEstimate)
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [discipline, setDiscipline] = useState(initialDiscipline);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [brief, setBrief] = useState(
    initialTier && initialEstimate
      ? `Scope estimate reference: ${initialTier} (${initialEstimate}). `
      : ''
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(STUDIO_FAQS[0].id);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (brief.trim().length < 20) {
      nextErrors.brief = 'Please share at least 20 characters describing your goals and timeline.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const code = `KS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmitted({
        fullName: fullName.trim(),
        email: email.trim(),
        company: company.trim() || 'Independent / Not specified',
        discipline,
        budget,
        brief: brief.trim(),
        referenceCode: code,
      });
      setIsSubmitting(false);
    }, 300);
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setErrors({});
    setShowEstimatorContext(false);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-14">
      {/* Page Header */}
      <section className="space-y-4 border-b border-slate-200 pb-10">
        <p className="text-sm font-medium text-slate-500">
          Start a Project · Response within 1 business day
        </p>
        <h1
          className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] max-w-3xl text-balance"
          style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)' }}
        >
          Schedule a technical discovery call.
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
          Tell us about the product you are building or modernizing. You will speak directly with
          the senior engineers leading architecture and delivery.
        </p>
      </section>

      {/* Main Split Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Studio Info + FAQs */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
            <h2 className="font-display text-lg font-bold text-slate-900">Studio Offices</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 text-sm">
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">Zurich Engineering Studio</p>
                <p className="text-slate-600">Limmatquai 94, 8001 Zürich, Switzerland</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900">London Product Practice</p>
                <p className="text-slate-600">18 Redchurch Street, Shoreditch, London E2 7DP</p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Direct Email</span>
                <a
                  href="mailto:hello@kestrelstudio.dev"
                  className="font-medium text-[#1E40AF] hover:underline"
                >
                  hello@kestrelstudio.dev
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Sprint Kickoff Window</span>
                <span className="font-medium text-slate-900">2–3 Weeks</span>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Common Engineering Questions
            </h2>
            <div className="divide-y divide-slate-200">
              {STUDIO_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-3 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-4 text-left py-1.5 text-sm font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] rounded-sm"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-slate-500 mt-0.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pt-2 pb-1 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Validated Project Brief Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          {submitted ? (
            <div className="space-y-6" role="status" aria-live="polite">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#1E40AF] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-mono-tabular text-xs text-slate-500">
                    Brief Recorded · Ref {submitted.referenceCode}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Discovery request received
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Thank you, {submitted.fullName}. A senior partner will review your brief and
                    send calendar availability to {submitted.email} within one business day.
                  </p>
                </div>
              </div>

              <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-5 space-y-3 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500">Organization</p>
                    <p className="font-medium text-slate-900 mt-0.5">{submitted.company}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Discipline Focus</p>
                    <p className="font-medium text-slate-900 mt-0.5">{submitted.discipline}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Target Budget</p>
                    <p className="font-mono-tabular font-medium text-slate-900 mt-0.5">
                      {submitted.budget}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-200">
                  <p className="text-xs text-slate-500">Project Summary</p>
                  <p className="text-slate-700 mt-1 leading-relaxed">{submitted.brief}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Send Another Inquiry</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="space-y-1 border-b border-slate-200 pb-5">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Project Brief & Scope
                </h2>
                <p className="text-sm text-slate-600">
                  Fields marked with * are required for us to prepare for our first call.
                </p>
              </div>

              {showEstimatorContext && initialTier && initialEstimate && (
                <div className="bg-[#F8F9FA] border border-slate-200 rounded-lg p-4 flex items-start justify-between gap-4 text-sm">
                  <div className="space-y-0.5">
                    <p className="font-semibold text-slate-900">
                      Scope Carried from Estimator
                    </p>
                    <p className="text-xs text-slate-600 font-mono-tabular">
                      {initialDiscipline} · {initialTier} · {initialEstimate}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowEstimatorContext(false)}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="full-name" className="block text-sm font-medium text-slate-900">
                    Full Name *
                  </label>
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    placeholder="Hannah Lindholm"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                  />
                  {errors.fullName && (
                    <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="work-email" className="block text-sm font-medium text-slate-900">
                    Work Email *
                  </label>
                  <input
                    id="work-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="hannah@company.com"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                  />
                  {errors.email && (
                    <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="company" className="block text-sm font-medium text-slate-900">
                    Company / Organization
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="ClearLedger AG"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="discipline" className="block text-sm font-medium text-slate-900">
                    Primary Discipline
                  </label>
                  <select
                    id="discipline"
                    name="discipline"
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                  >
                    {SERVICE_DISCIPLINES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Web Platforms">Web Platforms</option>
                    <option value="Design Systems">Design Systems</option>
                    <option value="Commerce">Commerce</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-medium text-slate-900">
                  Target Investment Range
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {BUDGET_OPTIONS.map((option) => {
                    const active = budget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBudget(option)}
                        aria-pressed={active}
                        className={`px-3 py-2.5 text-xs sm:text-sm font-mono-tabular font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                          active
                            ? 'border-[#1E40AF] bg-blue-50/50 text-[#1E40AF]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="project-brief" className="block text-sm font-medium text-slate-900">
                  Project Goals & Timeline *
                </label>
                <textarea
                  id="project-brief"
                  name="brief"
                  rows={5}
                  required
                  value={brief}
                  onChange={(e) => {
                    setBrief(e.target.value);
                    if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                  }}
                  aria-invalid={Boolean(errors.brief)}
                  placeholder="Describe your product, current technical stack, key bottlenecks, and target launch window..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
                />
                {errors.brief && (
                  <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.brief}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  NDA available upon request prior to technical walkthrough.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                >
                  {isSubmitting ? 'Sending Brief…' : 'Send Project Brief'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
