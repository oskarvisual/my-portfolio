import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ecommerceVideo from '../assets/videos/ecommerce.mp4';
import integrationsVideo from '../assets/videos/integrations.mp4';
import optimizationVideo from '../assets/videos/optimization.mp4';
import customappsVideo from '../assets/videos/customapps.mp4';
import stackVideo from '../assets/videos/stack.mp4';
import { getCdnVideoUrl } from '../utils/cdn';

gsap.registerPlugin(ScrollTrigger);

interface VideoStageProps {
  src: string;
  isActive: boolean;
  title: string;
  shouldPreload?: boolean;
}

const VideoStage: React.FC<VideoStageProps> = ({ src, isActive, title, shouldPreload = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);

  // Viewport intersection observer: detects when the video player is actually on-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const startPlayback = () => {
      try {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Video play deferred:', err);
          });
        }
      } catch (err) {
        console.warn('Video play error:', err);
      }
    };

    if (isActive && isInView) {
      if (video.readyState >= 2) {
        startPlayback();
      } else {
        video.addEventListener('canplay', startPlayback, { once: true });
        video.addEventListener('loadeddata', startPlayback, { once: true });
        // Call play directly to command the browser to load and buffer the media
        const p = video.play();
        if (p !== undefined) {
          p.catch(() => {});
        }
      }
    } else {
      video.pause();
    }
  }, [isActive, isInView, src]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#f5f3ee] border border-ink/10 shadow-sm flex items-center justify-center"
    >
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        loop={false}
        preload={shouldPreload ? 'auto' : 'none'}
        className="w-full h-full object-contain block bg-[#f5f3ee]"
        aria-label={`Demonstration video for ${title}`}
      >
        <track kind="captions" srcLang="en" label="English" default />
      </video>
    </div>
  );
};

interface ServiceData {
  id: string;
  number: string;
  category: string;
  title: string;
  punchline: string;
  description: string;
  tags: string[];
  videoSrc?: string;
}

const SERVICES_DATA: ServiceData[] = [
  {
    id: 'stack',
    number: '01',
    category: 'LANGUAGES, FRAMEWORKS & ARCHITECTURE',
    title: 'Engineering & Technology Stack',
    punchline: 'The right architecture for the problem — not the other way around.',
    description:
      'Full-stack software engineering across PHP, Laravel, JavaScript, TypeScript, Python, React, and Node.js. From scalable backend services and database architecture to modern interfaces, distributed caching, and API-driven applications. Technology choices driven by business requirements, performance, maintainability, and long-term reliability.',
    tags: [
      'PHP & Laravel',
      'JavaScript & TypeScript',
      'Python & FastAPI',
      'React & Node.js',
      'MySQL & PostgreSQL',
      'Redis',
      'Software Architecture',
      'API Engineering',
    ],
    videoSrc: getCdnVideoUrl(stackVideo, 'stack.mp4'),
  },
  {
    id: 'ai-engineering',
    number: '02',
    category: 'Artificial Intelligence & Agentic Systems',
    title: 'AI Engineering & Agentic Systems',
    punchline: 'Intelligent systems built for real-world business operations.',
    description:
      'Design and development of AI-powered applications, autonomous agents, multi-agent orchestration, and LLM integrations. From asynchronous generation pipelines and model abstraction to MCP tools, structured outputs, guardrails, context management, and AI cost optimization.',
    tags: [
      'LLM APIs',
      'MCP',
      'Agentic AI',
      'Ollama',
      'Python',
      'TypeScript',
      'Redis',
      'BullMQ',
      'n8n',
    ],
  },
  {
    id: 'ecommerce',
    number: '03',
    category: 'Architecture & Storefronts',
    title: 'Ecommerce Development & UX/UI',
    punchline: 'Storefronts built around the business — not around a template.',
    description:
      'Technical WooCommerce (Bedrock, HPOS, WP-CLI, Gutenberg, ACF Pro, custom plugins), Shopify Plus and BigCommerce. From Figma-to-code design systems and conversion-focused UX/UI (CRO checkout flows) to complex catalogs, tax rules, shipping workflows and account portals.',
    tags: ['WooCommerce (HPOS)', 'Shopify Plus', 'Design Systems & CRO', 'Figma-to-Code 1:1', 'Custom Plugins & Hooks', 'Bedrock & WP-CLI', 'Catalog & Checkout Ops'],
    videoSrc: getCdnVideoUrl(ecommerceVideo, 'ecommerce.mp4'),
  },
  {
    id: 'integrations',
    number: '04',
    category: 'Ecosystem & Pipelines',
    title: 'Integrations & Automation',
    punchline: 'Make your systems talk to each other without losing a single packet.',
    description:
      'Reliable backend pipelines engineered with webhooks, scheduled cron jobs, background queue processing, exponential retries, rate-limiting, and data synchronization across inventory, ERP, warehouse management and fulfillment.',
    tags: ['Webhooks & Cron Jobs', 'Background Retries & Queues', 'ShipStation & Finale', 'Salesforce CRM', 'n8n & Make', 'Warehouse & Fulfillment Sync'],
    videoSrc: getCdnVideoUrl(integrationsVideo, 'integrations.mp4'),
  },
  {
    id: 'performance',
    number: '05',
    category: 'Infrastructure & Observability',
    title: 'Infrastructure, Performance & Observability',
    punchline: 'Faster stores. Resilient servers. Zero unexpected downtime.',
    description:
      'Production server administration across Linux environments (DigitalOcean, AWS), Nginx, PHP-FPM, and Redis object caching. Full-stack observability and APM with New Relic, Bugsnag/Sentry exception tracking, edge acceleration with Cloudflare, SQL query indexing, and deep Core Web Vitals optimization.',
    tags: ['Linux / DigitalOcean / AWS', 'New Relic & Bugsnag APM', 'Nginx & Redis Cache', 'Cloudflare Edge', 'SQL Indexing & Audits', 'Core Web Vitals 100'],
    videoSrc: getCdnVideoUrl(optimizationVideo, 'optimization.mp4'),
  },
  {
    id: 'custom-apps',
    number: '06',
    category: 'Custom Software & Delivery',
    title: 'Custom Tools & Delivery',
    punchline: 'Tested code, verified releases, and tools built when off-the-shelf won’t cut it.',
    description:
      'Internal Retool dashboards, n8n & Make automated workflows, Python scripts, CLI utilities and custom plugins built with strict engineering discipline: QA regression testing, production validation, rapid troubleshooting, Git workflows, continuous integration and versioned releases.',
    tags: ['Retool Internal Apps', 'n8n & Make Automation', 'Python Scripts & CLIs', 'Custom WP Plugins', 'QA & Regression Testing', 'Versioned CI Deployments', 'AI Workflows (Codex, Claude)'],
    videoSrc: getCdnVideoUrl(customappsVideo, 'customapps.mp4'),
  },
];

/** Total number of capability stages — used by the scroll scrub and the stage indicators. */
const STAGE_COUNT = SERVICES_DATA.length;

export const WhatIBuild: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isSectionNear, setIsSectionNear] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeIdxRef = useRef(0);
  const isProgrammaticScrollRef = useRef(false);

  const programmaticTimeoutRef = useRef<number | null>(null);

  // Preload videos smoothly when approaching this section (400px margin)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsSectionNear(true);
          }
        });
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop only (>= 1024px): Pin viewport and scrub through the 5 panels
    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        pin: pinSectionRef.current,
        start: 'top top',
        end: '+=3000',
        onUpdate: (self) => {
          if (isProgrammaticScrollRef.current) return;
          const progress = self.progress;
          // Evenly split the scrub range across every stage
          const segment = 1 / STAGE_COUNT;
          const nextIdx = Math.min(
            STAGE_COUNT - 1,
            Math.max(0, Math.floor(progress / segment))
          );
          if (nextIdx !== activeIdxRef.current) {
            activeIdxRef.current = nextIdx;
            setActiveIdx(nextIdx);
          }
        },
      });

      scrollTriggerRef.current = st;

      return () => {
        scrollTriggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const handleSelectPanel = (idx: number) => {
    activeIdxRef.current = idx;
    setActiveIdx(idx);

    const st = scrollTriggerRef.current;
    if (!st) return;

    // Progress checkpoints that put the user inside each stage.
    // Stage 01 sits early (scrolls back up cleanly); the last stage sits near
    // the end (scrolling down immediately releases to the next section).
    const targets = SERVICES_DATA.map((_, i) => {
      const segment = 1 / STAGE_COUNT;
      if (i === 0) return segment * 0.25;
      if (i === STAGE_COUNT - 1) return 1 - segment * 0.1;
      return segment * (i + 0.45);
    });
    const targetProgress = targets[idx] ?? targets[0];
    const targetScroll = st.start + (st.end - st.start) * targetProgress;

    // Prevent onUpdate from executing during programmatic jump
    isProgrammaticScrollRef.current = true;
    if (programmaticTimeoutRef.current) {
      window.clearTimeout(programmaticTimeoutRef.current);
    }

    // Temporarily bypass smooth scrolling on the root element so the browser jumps in 0ms
    // without traversing or flickering intermediate panels
    const html = document.documentElement;
    const prevScrollBehavior = html.style.scrollBehavior;
    html.classList.remove('scroll-smooth');
    html.style.scrollBehavior = 'auto';

    window.scrollTo({ top: targetScroll, behavior: 'instant' });
    ScrollTrigger.update();

    requestAnimationFrame(() => {
      html.classList.add('scroll-smooth');
      if (prevScrollBehavior) {
        html.style.scrollBehavior = prevScrollBehavior;
      } else {
        html.style.removeProperty('scroll-behavior');
      }
    });

    // Hold the flag until CSS flex transitions settle
    programmaticTimeoutRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      programmaticTimeoutRef.current = null;
    }, 400);
  };

  return (
    <section id="what-i-build" ref={containerRef} className="relative w-full bg-paper">
      {/* Accordion Container (Pinned on desktop only, natural flow on mobile) */}
      <div
        ref={pinSectionRef}
        className="relative lg:min-h-[100svh] w-full flex flex-col justify-between py-12 md:py-16 lg:py-20 px-6 md:px-12 lg:px-16 border-t border-ink/10 overflow-visible lg:overflow-hidden"
      >
        {/* Section Header */}
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-5 h-[1px] bg-accent" />
              <p className="font-mono text-xs uppercase tracking-mega-wide text-accent font-medium">
                CORE CAPABILITIES · INTERACTIVE ACCORDION
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-ink tracking-tight">
              What I build.
            </h2>
          </div>
          <p className="font-editorial italic text-lg sm:text-xl md:text-2xl text-ink/75 max-w-md font-light">
            Technology should make the business simpler — not the other way around.
          </p>
        </div>

        {/* =================================================================== */}
        {/* DESKTOP: HORIZONTAL COLLAPSIBLE PANELS                             */}
        {/* =================================================================== */}
        <div className="hidden lg:flex max-w-7xl mx-auto w-full flex-1 gap-3 items-stretch min-h-[520px] max-h-[660px] mb-4">
          {SERVICES_DATA.map((service, idx) => {
            const isExpanded = activeIdx === idx;
            return (
              <div
                key={service.id}
                onClick={() => handleSelectPanel(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectPanel(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                style={{
                  // Expanded panel dominates; collapsed rails stay thin.
                  // Ratios are tuned for 5 stages so the open panel keeps
                  // a comfortable editorial width (12 cols of content).
                  flex: isExpanded ? '7 1 0%' : '0.42 1 0%',
                  transition: 'flex 0.65s cubic-bezier(0.25, 1, 0.5, 1)',
                }}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-500 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
                  isExpanded
                    ? 'bg-[#f5f3ee] border-ink/20 shadow-xl p-6 xl:p-8'
                    : 'bg-warm-100/50 hover:bg-warm-100 border-ink/10 px-2 py-4'
                }`}
              >
                {/* Collapsed Vertical View (Minimal padding so open item gets max width) */}
                {!isExpanded ? (
                  <div className="h-full flex flex-col justify-between items-center py-2 select-none min-h-0">
                    <span className="font-mono text-lg font-medium text-accent shrink-0">
                      {service.number}
                    </span>
                    <div className="[writing-mode:vertical-rl] rotate-180 font-sans font-bold text-[11px] xl:text-xs tracking-tight text-ink/75 group-hover:text-accent transition-colors my-auto whitespace-nowrap overflow-hidden text-ellipsis min-h-0">
                      {service.title}
                    </div>
                    <span className="w-6 h-6 rounded-full border border-ink/20 flex items-center justify-center font-mono text-[10px] text-ink-muted group-hover:bg-ink group-hover:text-paper transition-colors shrink-0">
                      +
                    </span>
                  </div>
                ) : (
                  /* Expanded Full Interactive View */
                  <div className="h-full flex flex-col justify-between animate-fade-in select-none">
                    {/* Top Row: Number, Category, Title */}
                    <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-3xl font-light text-accent tracking-tight">
                          {service.number}
                        </span>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
                            {service.category}
                          </span>
                          <h3 className="font-sans font-bold text-2xl text-ink">
                            {service.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Middle Grid: Narrative Copy Left (5 cols), 16:9 Video Right (7 cols).
                        Stages without a demo video expand the narrative to the full 12 columns. */}
                    <div className="grid grid-cols-12 gap-6 xl:gap-8 items-center my-auto py-3">
                      {/* Left Narrative */}
                      <div
                        className={`space-y-3.5 ${service.videoSrc ? 'col-span-5' : 'col-span-12'}`}
                      >
                        <p className="font-editorial italic text-xl xl:text-2xl text-ink leading-snug">
                          {service.punchline}
                        </p>
                        <p className="font-sans text-ink-muted text-xs sm:text-sm leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {service.tags.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-md text-[10px] xl:text-[11px] font-mono text-ink-muted bg-paper border border-ink/10"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: 16:9 Media Player (Desktop only) */}
                      {service.videoSrc && (
                        <div className="col-span-7">
                          {isDesktop && (
                            <VideoStage
                              src={service.videoSrc}
                              isActive={isExpanded}
                              title={service.title}
                              shouldPreload={isSectionNear}
                            />
                          )}
                        </div>
                      )}
                    </div>

                    {/* Bottom Indicator */}
                    <div className="flex items-center justify-between text-xs font-mono text-ink-muted border-t border-ink/10 pt-3">
                      <span>SCROLL OR CLICK TO CYCLE CAPABILITIES</span>
                      <span>
                        STAGE {String(idx + 1).padStart(2, '0')} / {String(STAGE_COUNT).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* =================================================================== */}
        {/* MOBILE & TABLET: RESPONSIVE EXPANDABLE ACCORDION                   */}
        {/* =================================================================== */}
        <div className="lg:hidden space-y-4 max-w-xl mx-auto w-full">
          {SERVICES_DATA.map((service, idx) => {
            const isExpanded = activeIdx === idx;
            return (
              <div
                key={service.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded ? 'bg-[#f5f3ee] border-ink/20 shadow-md p-5' : 'bg-warm-100/60 border-ink/10 p-4'
                }`}
              >
                <div
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  className="flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-bold text-accent">
                      {service.number}
                    </span>
                    <h3 className="font-sans font-bold text-base text-ink">
                      {service.title}
                    </h3>
                  </div>
                  <span className="font-mono text-sm text-ink-muted">
                    {isExpanded ? '−' : '+'}
                  </span>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-4 animate-fade-in">
                    <p className="font-editorial italic text-lg text-ink">
                      {service.punchline}
                    </p>
                    <p className="font-sans text-xs text-ink-muted leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {service.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-paper border border-ink/10 text-ink-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2">
                      {!isDesktop &&
                        (service.videoSrc ? (
                          <VideoStage
                            src={service.videoSrc}
                            isActive={isExpanded}
                            title={service.title}
                            shouldPreload={isSectionNear}
                          />
                        ) : null)}
                    </div>
                    {/* Stage indicator (mobile parity with the desktop panel footer) */}
                    <div className="flex items-center justify-between text-[10px] font-mono text-ink-muted border-t border-ink/10 pt-3">
                      <span>SCROLL OR CLICK TO CYCLE CAPABILITIES</span>
                      <span>
                        STAGE {String(idx + 1).padStart(2, '0')} /{' '}
                        {String(STAGE_COUNT).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Hidden Preloader: prime metadata for adjacent capability videos once approaching section */}
        {isSectionNear && (
          <div className="hidden" aria-hidden="true">
            {SERVICES_DATA.filter((s, i) => i !== activeIdx && Boolean(s.videoSrc)).map((s) => (
              <video key={`preload-${s.id}`} src={s.videoSrc} preload="metadata" muted playsInline />
            ))}
          </div>
        )}

        {/* Footer Navigation Tabs for Manual Jump */}
        <div className="max-w-7xl mx-auto w-full flex items-center justify-center gap-2 pt-4">
          {SERVICES_DATA.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => handleSelectPanel(idx)}
              className="py-3.5 px-1.5 flex items-center justify-center cursor-pointer min-h-[44px]"
              aria-label={`Jump to ${s.title}`}
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 block ${
                  activeIdx === idx ? 'w-10 bg-accent' : 'w-2 bg-ink/20 hover:bg-ink/40'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
