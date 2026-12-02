import React from 'react';

/**
 * TechStack
 * -----------------------------------------------------------------------------
 * Standalone, detailed technology toolkit section.
 *
 * It complements (rather than duplicates) the capabilities accordion:
 *  - This section  -> the detailed toolkit: every language, framework, database
 *                     and supporting platform, grouped and scannable.
 *  - The accordion -> the concise explanation of engineering capabilities.
 *
 * Design language is inherited from the rest of the site: editorial serif
 * headlines, mono eyebrows, warm neutral surfaces, hairline borders and the
 * terracotta accent.
 */

interface PrimaryTech {
  name: string;
  role: string;
}

const PRIMARY_TECH: PrimaryTech[] = [
  { name: 'PHP', role: 'Backend & Architecture' },
  { name: 'Laravel', role: 'Application Development' },
  { name: 'JavaScript', role: 'Frontend Engineering' },
  { name: 'TypeScript', role: 'Type-safe Applications' },
  { name: 'Python', role: 'Automation & APIs' },
  { name: 'React', role: 'Modern Interfaces' },
  { name: 'Node.js', role: 'Backend Services' },
  { name: 'MySQL', role: 'Database Engineering' },
  { name: 'PostgreSQL', role: 'Relational Databases' },
  { name: 'Redis', role: 'Caching & Performance' },
];

interface TechGroup {
  title: string;
  items: string[];
}

const SUPPORT_GROUPS: TechGroup[] = [
  {
    title: 'Cloud & Infrastructure',
    items: [
      'Linux',
      'Docker',
      'AWS',
      'DigitalOcean',
      'Cloudflare',
      'Nginx',
      'Apache',
      'PHP-FPM',
    ],
  },
  {
    title: 'DevOps & Reliability',
    items: [
      'Git',
      'GitHub Actions',
      'CI/CD',
      'New Relic',
      'Monitoring',
      'Automated Deployments',
    ],
  },
  {
    title: 'APIs & Integrations',
    items: [
      'REST APIs',
      'GraphQL',
      'Webhooks',
      'FastAPI',
      'Third-party Integrations',
    ],
  },
  {
    title: 'AI & Intelligent Automation',
    items: [
      'LLM Integrations',
      'AI Agents',
      'Workflow Automation',
      'AI-powered Applications',
    ],
  },
];

export const TechStack: React.FC = () => {
  return (
    <section
      id="tech-stack"
      className="relative bg-paper py-16 md:py-24 px-6 md:px-12 lg:px-16 border-t border-ink/10 selection:bg-accent/20"
    >
      <div className="max-w-7xl mx-auto space-y-10 md:space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-accent" />
            <p className="font-mono text-xs uppercase tracking-mega-wide text-accent font-medium">
              LANGUAGES, FRAMEWORKS &amp; ARCHITECTURE
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-ink tracking-tight">
            The toolkit behind the systems.
          </h2>

          <p className="font-editorial italic text-xl sm:text-2xl text-ink/80 mt-4 leading-relaxed font-light">
            The right architecture for the problem — not the other way around.
          </p>
        </div>

        {/* Primary Stack: Languages, Frameworks & Data */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-5 h-[1px] bg-ink/30" />
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
              Languages, Frameworks &amp; Data
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
            {PRIMARY_TECH.map((tech) => (
              <div
                key={tech.name}
                className="group rounded-2xl border border-ink/10 bg-warm-50/70 hover:bg-warm-100/70 hover:border-ink/25 transition-all duration-300 p-4 md:p-5 shadow-2xs hover:shadow-md"
              >
                <span className="font-sans font-bold text-lg md:text-xl text-ink group-hover:text-accent transition-colors block">
                  {tech.name}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted block mt-1 leading-tight">
                  {tech.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Supporting Stack: Infrastructure, Integrations & Intelligent Automation */}
        <div className="pt-4 border-t border-ink/10">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-5 h-[1px] bg-ink/30" />
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
              Infrastructure, Integrations &amp; Intelligent Automation
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {SUPPORT_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-ink/10 bg-warm-50/60 hover:bg-warm-100/60 transition-colors duration-300 p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-sans font-bold text-sm text-ink leading-tight">
                    {group.title}
                  </h4>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0 ml-2" />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded-md bg-paper border border-ink/10 font-mono text-[11px] text-ink/80 hover:text-ink hover:border-ink/25 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <div className="pt-8 md:pt-10 border-t border-ink/10 grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
          <p className="font-sans text-sm sm:text-base text-ink font-medium leading-relaxed">
            From cloud infrastructure and scalable backend systems to high-performance storefronts
            and complex business integrations.
          </p>
          <p className="font-sans text-sm sm:text-base text-ink-muted leading-relaxed">
            I engineer solutions across the entire stack, with performance, reliability, security,
            and scalability in mind.
          </p>
          <p className="font-editorial italic text-lg sm:text-xl text-accent font-semibold leading-snug">
            I solve the problem — not just the ticket.
          </p>
        </div>
      </div>
    </section>
  );
};
