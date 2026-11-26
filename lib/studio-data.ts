export type ImageAssetKey =
  | 'hero_studio'
  | 'work_fintech'
  | 'work_commerce'
  | 'work_design_system';

export interface StudioMetric {
  value: string;
  label: string;
  context: string;
}

export interface ServiceDiscipline {
  id: 'web-apps' | 'design-systems' | 'commerce' | 'performance';
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  outcome: string;
  stack: string[];
  deliverables: string[];
  typicalTimeline: string;
  startingBudget: string;
  baseWeeks: number;
  baseCostK: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: 'Web Platforms' | 'Design Systems' | 'Commerce';
  year: string;
  region: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  architecture: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  imageKey: ImageAssetKey;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcomeSummary: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  duration: string;
  description: string;
  artifact: string;
}

export interface StudioFaq {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_BENCHMARKS: StudioMetric[] = [
  {
    value: '99.4',
    label: 'Median Lighthouse Score',
    context: 'Across 18 production launches in 2025–2026',
  },
  {
    value: '38ms',
    label: 'Global Edge TTFB',
    context: 'Server-rendered React & regional cache routing',
  },
  {
    value: '42+',
    label: 'Shipped Web Platforms',
    context: 'Built for European & North American teams',
  },
  {
    value: '14 Days',
    label: 'Production Sprint Cadence',
    context: 'Every milestone deployed to live staging URLs',
  },
];

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: 'web-apps',
    index: '01.',
    title: 'Full-Stack Web Applications',
    shortTitle: 'Web Applications',
    summary:
      'Custom TypeScript and Next.js applications engineered for complex workflows, client portals, and multi-tenant B2B products.',
    outcome:
      'Replace fragmented spreadsheets and sluggish legacy portals with sub-second server-rendered interfaces.',
    stack: ['Next.js App Router', 'TypeScript', 'PostgreSQL', 'Edge Middleware'],
    deliverables: [
      'Relational data modeling and typed API contracts',
      'Role-based access control and audit logging',
      'End-to-end Playwright test coverage for critical paths',
      'Zero-downtime CI/CD deployment pipeline',
    ],
    typicalTimeline: '6–10 weeks',
    startingBudget: '$35,000',
    baseWeeks: 8,
    baseCostK: 42,
  },
  {
    id: 'design-systems',
    index: '02.',
    title: 'Design Systems & UI Architecture',
    shortTitle: 'Design Systems',
    summary:
      'Accessible, token-driven component libraries unifying product teams across React, Tailwind CSS, and Figma.',
    outcome:
      'Cut frontend feature delivery time in half while enforcing WCAG AA contrast and keyboard navigation.',
    stack: ['React 19', 'Tailwind CSS', 'Radix Primitives', 'Storybook'],
    deliverables: [
      'Semantic color, spacing, and typography token architecture',
      '35+ documented, keyboard-accessible UI primitives',
      'Automated visual regression and contrast checks',
      'Direct Figma-to-code component parity guide',
    ],
    typicalTimeline: '4–7 weeks',
    startingBudget: '$24,000',
    baseWeeks: 5,
    baseCostK: 28,
  },
  {
    id: 'commerce',
    index: '03.',
    title: 'Headless Commerce Platforms',
    shortTitle: 'Headless Commerce',
    summary:
      'High-conversion storefronts built with custom product configurators, localized pricing, and instant page transitions.',
    outcome:
      'Eliminate third-party theme bloat and lift mobile checkout completion with tailored storefront engineering.',
    stack: ['Next.js Commerce', 'Stripe / Adyen', 'Sanity CMS', 'Algolia Search'],
    deliverables: [
      'Custom multi-currency cart and tax calculation flow',
      'Interactive 2D/3D product specification configurators',
      'Editorial lookbook CMS with instant preview publishing',
      'Inventory webhook synchronization with ERP systems',
    ],
    typicalTimeline: '8–12 weeks',
    startingBudget: '$48,000',
    baseWeeks: 10,
    baseCostK: 55,
  },
  {
    id: 'performance',
    index: '04.',
    title: 'Performance & Core Web Vitals',
    shortTitle: 'Performance Audits',
    summary:
      'Deep diagnostic engineering to eliminate layout shift, trim JavaScript bundles, and stabilize high-traffic web properties.',
    outcome:
      'Achieve passing Core Web Vitals across mobile networks and reduce cloud compute spend through disciplined caching.',
    stack: ['OpenTelemetry', 'Bundle Analyzer', 'Cloudflare Workers', 'React Profiler'],
    deliverables: [
      'Flamegraph profiling of render blocking scripts and hydration',
      'Database query indexing and cache-control strategy',
      'Image, font, and third-party script payload reduction',
      'Live Core Web Vitals telemetry dashboard handover',
    ],
    typicalTimeline: '2–4 weeks',
    startingBudget: '$14,000',
    baseWeeks: 3,
    baseCostK: 16,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'clearledger-treasury',
    title: 'ClearLedger Treasury Workspace',
    client: 'ClearLedger AG',
    category: 'Web Platforms',
    year: '2026',
    region: 'Zurich',
    headlineMetric: '-64% Report Generation Latency in 8 Weeks',
    summary:
      'Rebuilt a multi-currency corporate treasury dashboard handling live FX settlements, approval queues, and audit exports.',
    challenge:
      'ClearLedger’s legacy single-page app took over 4.2 seconds to hydrate large portfolio tables, causing frequent timeouts for finance teams during quarter-end close.',
    architecture:
      'Migrated to streaming React Server Components with virtualized tabular grids, optimistic mutation queues, and edge-cached FX reference lookups.',
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    metrics: [
      { label: 'Interaction Latency', value: '-64%' },
      { label: 'Table Render (10k rows)', value: '18ms' },
      { label: 'Quarter-End Adoption', value: '98.6%' },
    ],
    imageKey: 'work_fintech',
    imageAlt: 'ClearLedger financial analytics web application displayed on an aluminum laptop',
  },
  {
    id: 'luminae-commerce',
    title: 'Luminae Architectural Lighting Storefront',
    client: 'Luminae Studio',
    category: 'Commerce',
    year: '2025',
    region: 'Milan & London',
    headlineMetric: '+41% Mobile Checkout Completion in 90 Days',
    summary:
      'Engineered a custom headless storefront and brass finish configurator for an architectural lighting manufacturer.',
    challenge:
      'Trade architects struggled to specify pendant drop lengths and voltage variants on the previous template storefront, resulting in manual email back-and-forth.',
    architecture:
      'Built an interactive specification builder tied to live SKU rules, downloadable PDF cut-sheets, and one-step multi-currency Stripe checkout.',
    stack: ['Next.js', 'Sanity CMS', 'Stripe', 'Edge Caching'],
    metrics: [
      { label: 'Mobile Checkout Lift', value: '+41%' },
      { label: 'Largest Contentful Paint', value: '0.9s' },
      { label: 'Trade Spec Downloads', value: '3.4x' },
    ],
    imageKey: 'work_commerce',
    imageAlt: 'Luminae architectural lighting e-commerce storefront on a studio monitor',
  },
  {
    id: 'nordicgrid-system',
    title: 'NordicGrid Unified Component System',
    client: 'NordicGrid Energy',
    category: 'Design Systems',
    year: '2026',
    region: 'Oslo',
    headlineMetric: '52% Faster Feature Ship Rate Across 4 Squads',
    summary:
      'Designed and implemented a single accessible React component library unifying four separate energy telemetry portals.',
    challenge:
      'Four product teams maintained duplicate date pickers, form controls, and chart shells with inconsistent keyboard focus behavior and contrast failures.',
    architecture:
      'Delivered a versioned monorepo package with semantic tokens, Radix accessibility primitives, strict TypeScript props, and automated WCAG AA checks.',
    stack: ['React 19', 'Radix UI', 'Tailwind CSS', 'Playwright'],
    metrics: [
      { label: 'UI Code Duplication', value: '-71%' },
      { label: 'WCAG AA Compliance', value: '100%' },
      { label: 'Squad Release Velocity', value: '+52%' },
    ],
    imageKey: 'work_design_system',
    imageAlt: 'Modular UI component library displayed on a tablet beside architectural grid notebooks',
  },
  {
    id: 'veridian-portal',
    title: 'Veridian Logistics Client Portal',
    client: 'Veridian Freight',
    category: 'Web Platforms',
    year: '2025',
    region: 'Rotterdam',
    headlineMetric: '+142% Qualified Enterprise Demos in 4 Months',
    summary:
      'Combined an ultra-fast public route estimator with an authenticated customs documentation workspace for freight forwarders.',
    challenge:
      'Prospective shippers bounced from slow quote forms while existing customers called support daily for container clearance statuses.',
    architecture:
      'Created an instant edge-cached lane calculator on the marketing site feeding directly into a real-time shipment status workspace.',
    stack: ['Next.js', 'TypeScript', 'Cloudflare Edge', 'REST Webhooks'],
    metrics: [
      { label: 'Qualified Demos', value: '+142%' },
      { label: 'Support Ticket Drop', value: '-38%' },
      { label: 'Lighthouse Performance', value: '99/100' },
    ],
    imageKey: 'hero_studio',
    imageAlt: 'Kestrel Studio engineers reviewing web architecture wireframes in the studio',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'clearledger-testimonial',
    quote:
      'Before Kestrel stepped in, our treasury tables stalled whenever clients loaded quarterly settlements. They re-architected our server rendering layer in eight weeks, cutting report latency by 64% without disrupting live customer accounts.',
    author: 'Henrik Lindholm',
    role: 'VP of Product Engineering',
    organization: 'ClearLedger AG',
    outcomeSummary: '64% faster report generation across 10k-row ledgers',
  },
  {
    id: 'luminae-testimonial',
    quote:
      'Our previous storefront forced architects to email us for every custom pendant spec. Kestrel built a clean specification flow and headless checkout that raised mobile conversions by 41% in the first quarter after launch.',
    author: 'Clara Bellini',
    role: 'Managing Director',
    organization: 'Luminae Studio',
    outcomeSummary: '41% lift in mobile checkout completion within 90 days',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01.',
    title: 'Architecture & Discovery',
    duration: 'Week 1',
    description:
      'We audit existing bottlenecks, map core user journeys, and lock down data models, hosting topology, and measurable performance targets.',
    artifact: 'Technical Architecture Specification & Milestone Schedule',
  },
  {
    index: '02.',
    title: 'Interface Prototyping',
    duration: 'Weeks 2–3',
    description:
      'High-craft layout grids, typography scales, and interactive state prototypes tested directly in the browser rather than static slides.',
    artifact: 'Interactive Browser Prototype & Token System',
  },
  {
    index: '03.',
    title: 'Production Engineering',
    duration: 'Weeks 4–8',
    description:
      'Two-week engineering sprints delivering clean TypeScript modules, automated accessibility checks, and live staging URLs for your team.',
    artifact: 'Tested Production Repository & Staging Previews',
  },
  {
    index: '04.',
    title: 'Telemetry & Handover',
    duration: 'Final Week',
    description:
      'Zero-downtime launch, Core Web Vitals monitoring, documentation, and hands-on walkthroughs for your internal engineering staff.',
    artifact: 'Runbooks, Monitoring Setup & Codebase Ownership Transfer',
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    id: 'ownership',
    question: 'Do we retain full ownership of the codebase and design tokens?',
    answer:
      'Yes. Everything we engineer is committed directly to your GitHub or GitLab organization from day one under full IP assignment. There are no proprietary runtime lock-ins or ongoing licensing fees.',
  },
  {
    id: 'engagement',
    question: 'How does your team integrate with existing internal developers?',
    answer:
      'We work inside your pull-request workflow, Slack channels, and issue tracker. When internal engineers are present, we co-author architectural RFCs and pair during handover so your team owns every module confidently.',
  },
  {
    id: 'support',
    question: 'What happens after the initial platform launch?',
    answer:
      'Every launch includes a 30-day stabilization warranty covering bug fixes and performance tuning. Teams that want ongoing sprint velocity can transition to a quarterly engineering retainer.',
  },
];
