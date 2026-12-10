import React, { useState, useRef } from 'react';

interface Project {
  number: string;
  title: string;
  clientType: string;
  highlightMetric: string;
  description: string;
  stack: string[];
  architecturePoints: string[];
  url?: string;
  urlLabel?: string;
}

const NOXGEAR_PROJECT: Project = {
  number: '02',
  title: 'Noxgear – Custom Post-Purchase Upsell & Payment Orchestration Engine',
  clientType: 'Ecommerce · Payment Engineering · Conversion Optimization',
  highlightMetric: 'One-Click Post-Purchase Upsells · Secure Payment Orchestration',
  description:
    'Designed and engineered a custom post-purchase upsell engine for Noxgear, enabling customers to purchase additional products with a single click after completing their initial checkout, without re-entering payment information. Built on top of WooCommerce and Stripe, the solution orchestrates secure payment reuse, dynamic offer acceptance, Strong Customer Authentication (SCA), and order fulfillment synchronization. The system was designed to maximize Average Order Value (AOV) while maintaining payment integrity and a frictionless customer experience.',
  architecturePoints: [
    'One-Click Post-Purchase Engine: Custom upsell architecture designed to increase revenue per transaction without introducing additional checkout friction.',
    'Stripe Payment Orchestration: Integration with Stripe Unified Payment Experience (UPE), reusable payment methods, and additional payment authorization flows.',
    'Dynamic 3D Secure Authentication: Handles additional authentication requirements while preserving the continuity of the post-purchase experience.',
    'Secure Token-Based Architecture: Time-limited transaction tokens with a 15-minute expiration window to protect post-purchase operations.',
    'Order Lifecycle Management: Coordinated WooCommerce order and payment states to maintain transaction consistency throughout the upsell journey.',
    'Fulfillment Synchronization: ShipStation integration with payment-aware order handling, preventing premature fulfillment of unpaid transactions.',
  ],
  stack: [
    'PHP',
    'WooCommerce',
    'JavaScript',
    'Stripe API',
    'Stripe UPE',
    '3D Secure',
    'REST APIs',
    'ShipStation',
  ],
  urlLabel: 'Full-Stack Commerce Engine',
};

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'Rendr – AI Creative Studio & Multi-Tenant SaaS Platform',
    clientType: 'AI-Powered Creative Studio · Multi-Tenant SaaS · Full-Stack Platform',
    highlightMetric: 'Brand-Aware AI Generation · Workspace-Scoped Architecture',
    description:
      'Designed and engineered Rendr, an AI-powered creative platform that helps brands and ecommerce teams produce visual content while maintaining a consistent brand identity. The platform brings together brand management, curated creative references, avatars, and AI generation in a collaborative studio. Built as a full-stack TypeScript monorepo, Rendr includes a workspace-scoped API, asynchronous generation workers, granular permissions, credit management, and an internal administration console for operating and curating the platform.',
    architecturePoints: [
      'Brand-Aware Creative Studio: A collaborative workspace where teams manage brand identity, select creative references and avatars, and generate visual assets.',
      'Multi-Tenant Architecture: Workspace-scoped data access, role-based permissions, and isolated customer assets designed to support multiple organizations securely.',
      'Asynchronous AI Generation: Redis and BullMQ workers process creative jobs in the background, with centralized integration through the KIE AI gateway.',
      'Internal Administration Console: Dedicated tools for managing platform content, publishing approved references and avatars, and controlling operator access through granular permissions.',
      'Shared Contracts & Modular Monorepo: Zod schemas and shared packages connect the applications, API, workers, and domain logic, helping keep data consistent across the platform.',
      'Production Delivery & Quality Gates: Automated testing, database migrations, and CI/CD pipelines support separate staging and production environments.',
    ],
    stack: ['TypeScript', 'React', 'Fastify', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Zod', 'S3 / Cloudflare R2', 'KIE AI', 'Docker', 'GitHub Actions'],
    urlLabel: 'Under Construction',
  },
  NOXGEAR_PROJECT,
  {
    number: '03',
    title: 'Great Old Broads for Wilderness – Enterprise Platform & Custom UX/UI Design System',
    clientType: 'National Conservation Non-Profit (US)',
    highlightMetric: 'Custom UX/UI Design System · 20+ Native Gutenberg Blocks · Monorepo',
    description:
      'Engineered an enterprise-grade digital platform and a 100% bespoke UX/UI design system for Great Old Broads for Wilderness, a prominent US women-led grassroots conservation non-profit. Replaced bulky third-party page builders with 20+ native custom Gutenberg blocks (React + PHP SSR), delivering 1:1 visual parity between the WordPress editor and frontend, frictionless donation funnels, and sub-second Core Web Vitals.',
    architecturePoints: [
      'Bespoke UX/UI Design System: Proprietary design tokens (broads-purple, coral, sunshine), Geist & Inter typography, and conversion-optimized donation & grassroots advocacy funnels.',
      '20+ Native Custom Gutenberg Blocks: Hybrid architecture coupling React/JSX block editors with PHP SSR classes (GreatOldBroads_Abstract_Block) for semantic, zero-bloat HTML output.',
      '1:1 Visual Parity (Editor vs. Frontend): What content teams construct in the React editor matches the live public experience pixel-for-pixel, eliminating layout surprises.',
      'Modular Monorepo Architecture: Strict separation of concerns segregating theme presentation, decoupled portable custom-plugins, mu-plugins, and Docker Compose local orchestration.',
    ],
    stack: [
      'WordPress',
      'PHP 8.3 OOP',
      'React',
      'Gutenberg API',
      'Tailwind CSS 3.4',
      'esbuild',
      'Lucide Icons',
      'Docker Compose',
      'MariaDB 11.4',
    ],
    urlLabel: 'Under Construction',
  },
  {
    number: '04',
    title: 'AT3 Tactical – Custom Enterprise Ecommerce Engine & 14 Bespoke Plugins',
    clientType: 'AT3 Tactical · High-Volume Technical Commerce',
    highlightMetric: '$45M+ Lifetime GMV · Bespoke Theme · 14 Custom Plugins',
    description:
      'Architected and engineered the end-to-end ecommerce technology stack for AT3 Tactical—combining a high-conversion custom WooCommerce theme with a proprietary ecosystem of 14 bespoke plugins and cloud microservices. Replaced fragile off-the-shelf plugins with purpose-built, battle-tested solutions: sub-50ms Algolia search, AWS S3/CloudFront asset offloading, real-time Finale Inventory RMA reconciliation, automated affiliate syndication feeds, and zero-defect ShipStation fulfillment routing.',
    architecturePoints: [
      'Bespoke WooCommerce Theme: Engineered from scratch for complex variation discovery, technical gear specifications, and lightning-fast checkout flow.',
      'Sub-50ms Algolia Search & Facets: Enterprise catalog indexing with instant autocomplete, attribute-based filtering, and typo-tolerant discovery across 15,000+ SKUs.',
      'Automated Multi-Channel Feed Syndication: Custom feed engines for AvantLink and Gun.deals with automated XML generation, commission tiers, and health alerts.',
      'Two-Way ERP & RMA Inventory Automation: Real-time Finale Inventory synchronization converting customer returns and open-box items into sellable inventory.',
      'Cloud Media Offloading & Operations: Automated batch AWS S3 + CloudFront CDN migration eliminating disk bloat, paired with Help Scout HPOS order integration and Make.com automation hubs.',
    ],
    stack: [
      'WooCommerce',
      'PHP 8.2',
      'MySQL',
      'Algolia',
      'AWS S3 / CloudFront',
      'Finale Inventory',
      'ShipStation',
      'Make.com',
      'Help Scout',
      'Gutenberg',
    ],
    url: 'https://www.at3tactical.com',
    urlLabel: 'Visit Storefront',
  },
  {
    number: '05',
    title: 'AI Product Questions & Answers',
    clientType: 'Shopify App Store · Conversational Commerce',
    highlightMetric: 'Automated Customer Inquiry Resolution · Conversion Uplift',
    description:
      'Storefront AI concierge that resolves pre-purchase customer inquiries on product pages in real time. Automatically grounds answers in product specifications, catalog descriptions, and merchant policies to eliminate buyer hesitation.',
    architecturePoints: [
      'Grounding pipeline synthesizing instant answers from live product descriptions & vendor metafields',
      'Merchant moderation dashboard with manual review queues, custom responses, and FAQ publishing',
      'Event-driven background automation and ingestion pipelines orchestrated with n8n workflows',
      'Ultra-lightweight embeddable storefront widgets with sub-50ms render overhead and conversion tracking',
    ],
    stack: [
      'Shopify CLI',
      'React',
      'Node.js',
      'OpenAI API',
      'n8n',
      'GraphQL Admin API',
      'Redis',
      'Shopify App Bridge',
    ],
    url: 'https://orivisdev.shop/app/ai-product-questions-answers/',
    urlLabel: 'View Live App',
  },
  {
    number: '06',
    title: 'Wave Putaway App & Python Logistics API',
    clientType: 'AT3 Tactical · Industrial Warehouse Mobile Software',
    highlightMetric: '0% Placement Errors · 50% Dock-to-Stock Acceleration',
    description:
      'Industrial mobile workstation and Python backend connecting warehouse floor operators (Retool Mobile + Zebra) with Finale Inventory. Guides operators through fail-safe scan putaway, cart lock concurrency, split-bin allocations, and real-time ERP inventory reconciliation.',
    architecturePoints: [
      'Real-Time Cart & Session Concurrency: Prevents collision on the same receiving cart, supports seamless shift takeovers, and tracks item-level operator progress.',
      'Scan-Guided Verification & Split Putaway: Laser barcode validation (RCV Cart ➔ SKU ➔ Bin) with dynamic split putaway across multiple destination bins without count drift.',
      'Idempotent Finale Inventory Sync: Background Redis queues with dry-run transfer simulations and incremental 3-phase synchronization ensuring zero duplicate records.',
    ],
    stack: [
      'Python (FastAPI)',
      'Retool Mobile',
      'Zebra DataWedge',
      'Finale Inventory API',
      'PostgreSQL',
      'Redis',
      'Docker',
    ],
    urlLabel: 'Enterprise Operations',
  },
];

const renderProjectCard = (proj: Project, isMobileSlide = false) => (
  <div
    key={proj.number}
    className={`group rounded-3xl border border-ink/15 bg-warm-50/70 hover:bg-warm-100/60 p-7 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:border-ink/30 hover:shadow-xl ${
      isMobileSlide ? 'animate-fade-in h-full' : ''
    }`}
  >
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-y-2 border-b border-ink/10 pb-4">
        <span className="font-mono text-2xl font-light text-accent">
          {proj.number}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {proj.clientType}
          </span>
          {proj.url ? (
            <a
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${proj.urlLabel || 'View Project'}: ${proj.title}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-ink/5 hover:bg-accent hover:text-paper text-ink transition-all border border-ink/10 hover:border-accent ml-1 group/btn"
            >
              <span>{proj.urlLabel || 'View'}</span>
              <span className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                ↗
              </span>
            </a>
          ) : (
            proj.urlLabel && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border ml-1 ${
                  proj.urlLabel.toLowerCase().includes('construction')
                    ? 'bg-amber-500/15 text-amber-950 font-semibold border-amber-500/40'
                    : 'bg-ink/5 text-ink-muted border-ink/10'
                }`}
              >
                {proj.urlLabel.toLowerCase().includes('construction') && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                )}
                <span>{proj.urlLabel}</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* Metric pill */}
      <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs font-semibold">
        {proj.highlightMetric}
      </div>

      {/* Title & Description */}
      <div>
        {proj.url ? (
          <a
            href={proj.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/title inline-block"
          >
            <h3 className="text-2xl sm:text-3xl font-sans font-bold text-ink tracking-tight group-hover/title:text-accent transition-colors">
              {proj.title}
            </h3>
          </a>
        ) : (
          <h3 className="text-2xl sm:text-3xl font-sans font-bold text-ink tracking-tight group-hover:text-accent transition-colors">
            {proj.title}
          </h3>
        )}
        <p className="font-sans text-ink-muted text-sm sm:text-base leading-relaxed mt-3">
          {proj.description}
        </p>
      </div>

      {/* Key Architecture Highlights */}
      <div className="space-y-2 pt-2 border-t border-ink/10">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
          Architecture &amp; Business Value:
        </span>
        <ul className="space-y-1.5 text-xs font-sans text-ink/90">
          {proj.architecturePoints.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <span className="text-accent mt-0.5 shrink-0">✦</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    {/* Tech Stack Chips */}
    <div className="pt-6 mt-6 border-t border-ink/10 flex flex-wrap gap-2">
      {proj.stack.map((t) => (
        <span
          key={t}
          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-ink-muted bg-paper border border-ink/10"
        >
          {t}
        </span>
      ))}
    </div>
  </div>
);

export const Projects: React.FC = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const handleSelectProject = (idx: number) => {
    const boundedIdx = Math.max(0, Math.min(PROJECTS.length - 1, idx));
    setActiveProjectIndex(boundedIdx);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartXRef.current;
    const deltaY = touchEndY - touchStartYRef.current;

    // Must be predominantly horizontal and exceed threshold (35px)
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        if (activeProjectIndex < PROJECTS.length - 1) {
          handleSelectProject(activeProjectIndex + 1);
        }
      } else {
        if (activeProjectIndex > 0) {
          handleSelectProject(activeProjectIndex - 1);
        }
      }
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const handleTouchCancel = () => {
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const activeProject = PROJECTS[activeProjectIndex];

  return (
    <section
      id="projects"
      className="relative bg-paper py-14 md:py-36 px-6 md:px-12 lg:px-16 border-t border-ink/10 selection:bg-accent/20"
    >
      <div className="max-w-7xl mx-auto space-y-10 md:space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-accent" />
            <p className="font-mono text-xs uppercase tracking-mega-wide text-accent font-medium">
              SELECTED WORK &amp; CASE STUDIES
            </p>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold text-ink tracking-tight">
            Recent projects.
          </h2>

          <p className="font-editorial italic text-2xl sm:text-3xl text-ink/80 mt-4 leading-relaxed font-light">
            Real systems built for scale, reliability, and revenue.
          </p>
        </div>

        {/* ================================================================= */}
        {/* MOBILE ONLY (< 768px): INTERACTIVE SLIDER WITH SWIPE & PAGINATION */}
        {/* ================================================================= */}
        <div
          className="md:hidden flex flex-col touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
        >
          {/* Top Navigation Bar: Stage Counter + Swipe Hint + Prev/Next Arrows */}
          <div className="flex items-center justify-between pb-3.5 select-none">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                PROJECT {activeProject.number} / 0{PROJECTS.length}
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                · Swipe left/right
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSelectProject(activeProjectIndex - 1)}
                disabled={activeProjectIndex === 0}
                aria-label="Previous project"
                className="w-9 h-9 rounded-full border border-ink/15 flex items-center justify-center text-ink text-sm bg-warm-100 hover:bg-ink hover:text-paper disabled:opacity-25 disabled:pointer-events-none transition-colors shadow-2xs"
              >
                ←
              </button>
              <button
                onClick={() => handleSelectProject(activeProjectIndex + 1)}
                disabled={activeProjectIndex === PROJECTS.length - 1}
                aria-label="Next project"
                className="w-9 h-9 rounded-full border border-ink/15 flex items-center justify-center text-ink text-sm bg-warm-100 hover:bg-ink hover:text-paper disabled:opacity-25 disabled:pointer-events-none transition-colors shadow-2xs"
              >
                →
              </button>
            </div>
          </div>

          {/* Active Project Slide */}
          {renderProjectCard(activeProject, true)}

          {/* Bottom Controls & Pagination Bar */}
          <div className="w-full flex flex-col items-center justify-between gap-4 pt-6 mt-6 border-t border-ink/10">
            {/* Active Project Status */}
            <div className="text-xs font-mono text-ink-muted flex items-center gap-2">
              <span className="text-accent font-semibold">
                PROJECT {activeProject.number} / 0{PROJECTS.length}
              </span>
              <span>·</span>
              <span className="text-ink truncate max-w-[220px]">{activeProject.title}</span>
            </div>

            {/* Interactive Project Pills */}
            <div className="flex items-center gap-2">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.number}
                  onClick={() => handleSelectProject(idx)}
                  className="py-3.5 px-1.5 flex items-center justify-center cursor-pointer min-h-[44px]"
                  aria-label={`Jump to project 0${idx + 1}: ${p.title}`}
                >
                  <span
                    className={`h-2 rounded-full transition-all duration-300 block ${
                      activeProjectIndex === idx ? 'w-10 bg-accent' : 'w-2.5 bg-ink/20 hover:bg-ink/40'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP / TABLET (>= 768px): ORIGINAL 2-COLUMN GRID               */}
        {/* ================================================================= */}
        <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((proj) => renderProjectCard(proj, false))}
        </div>
      </div>
    </section>
  );
};
