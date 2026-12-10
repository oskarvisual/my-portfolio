import React from 'react';
import fixMyTrafficWebp from '../assets/images/fix-my-traffic.webp';
import remoteLiveWebp from '../assets/images/remote-live.webp';
import darts3dWebp from '../assets/images/3d-darts.webp';
import worldCup90Webp from '../assets/images/world-cup-90.webp';
import sniperDuelWebp from '../assets/images/sniper-duel-1v1.webp';
import { getCdnImageUrl } from '../utils/cdn';

interface GameItem {
  id: string;
  title: string;
  description: string; // Max 150 chars
  url: string;
  imageSrc: string;
  localFallback: string; // Bundled asset used if the CDN file is not yet uploaded
}

const GAMES: GameItem[] = [
  {
    id: '3d-darts',
    title: '3D Darts',
    description:
      'First-person 3D darts for YouTube Playables: charge your throw, fight the shake, and outscore the CPU as the board drifts away.',
    url: 'https://oskarvisual.github.io/youtube-playables-3d-darts/',
    imageSrc: getCdnImageUrl(darts3dWebp, '3d-darts.webp'),
    localFallback: darts3dWebp,
  },
  {
    id: 'world-cup-90',
    title: 'World Cup 90',
    description:
      '16-bit pixel-art football classic: juggle possession, counter-attack and outscore your rival in the pixel-perfect World Cup.',
    url: 'https://oskarvisual.github.io/world-cup-90-16bit-football/',
    imageSrc: getCdnImageUrl(worldCup90Webp, 'world-cup-90.webp'),
    localFallback: worldCup90Webp,
  },
  {
    id: 'sniper-duel-1v1',
    title: 'Sniper Duel 1v1',
    description:
      'Turn-based 3D sniper duel: pick your stance, use cover and land the headshot before the CPU finds its range.',
    url: 'https://oskarvisual.github.io/sniper-duel-1v1/',
    imageSrc: getCdnImageUrl(sniperDuelWebp, 'sniper-duel-1v1.webp'),
    localFallback: sniperDuelWebp,
  },
  {
    id: 'fix-my-traffic',
    title: 'Fix My Traffic',
    description:
      'Urban mobility & municipal politics simulation: modernize real-world transit corridors, dig subways, and balance budgets.',
    url: 'https://oskarvisual.github.io/fix-my-traffic/',
    imageSrc: getCdnImageUrl(fixMyTrafficWebp, 'fix-my-traffic.webp'),
    localFallback: fixMyTrafficWebp,
  },
  {
    id: 'remote-life',
    title: 'Remote Life',
    description:
      'Chaotic 2D pixel-art survival simulator: balance remote dev work, family chaos, and sanity without getting fired.',
    url: 'https://oskarvisual.github.io/Remote-Life/',
    imageSrc: getCdnImageUrl(remoteLiveWebp, 'remote-live.webp'),
    localFallback: remoteLiveWebp,
  },
];

export const Games: React.FC = () => {
  return (
    <section
      id="games"
      className="relative bg-paper py-20 md:py-28 px-6 md:px-12 lg:px-16 border-t border-ink/10 selection:bg-accent/20"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-accent" />
            <p className="font-mono text-xs uppercase tracking-mega-wide text-accent font-medium">
              CREATIVE ENGINEERING LAB
            </p>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold text-ink tracking-tight">
            Creative Engineering Lab.
          </h2>

          <p className="font-editorial italic text-lg sm:text-xl md:text-2xl text-ink/80 mt-4 leading-relaxed font-light">
            A collection of personal experiments exploring game development, interactive
            experiences, AI-assisted engineering, and emerging technologies. Built out of curiosity,
            creativity, and a passion for solving new technical challenges.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GAMES.map((game) => (
            <a
              key={game.id}
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-ink/15 bg-warm-50/70 hover:bg-warm-100/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-ink/30 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Screenshot Thumbnail */}
              <div className="w-full aspect-[16/9] bg-ink overflow-hidden border-b border-ink/10 relative">
                <img
                  src={game.imageSrc}
                  alt={`${game.title} screenshot`}
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    // Fall back to the locally bundled asset if the CDN copy is
                    // missing (e.g. a newly added game not yet synced to Spaces).
                    const img = e.currentTarget;
                    if (img.src !== game.localFallback) {
                      img.src = game.localFallback;
                    }
                  }}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Body: Only Title, Short Description (<=150 chars), and Play Link */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-sans font-bold text-ink tracking-tight group-hover:text-accent transition-colors">
                      {game.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-ink text-paper group-hover:bg-accent transition-colors shrink-0">
                      <span>Play</span>
                      <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    </span>
                  </div>

                  <p className="font-sans text-ink-muted text-sm leading-relaxed mt-2.5">
                    {game.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
