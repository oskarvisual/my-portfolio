/**
 * Generate optimized 16:9 WebP thumbnails for the "My games" section.
 *
 * Source: the local game repositories' docs/screenshot.png files.
 * Output: src/assets/images/<slug>.webp (800x466) — matching the existing
 *         fix-my-traffic.webp / remote-live.webp dimensions & style.
 *
 * Usage: node scripts/make-game-thumbnails.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const WEB_ROOT = path.resolve(ROOT, '..');

const OUT_W = 800;
const OUT_H = 466; // 800 / 466 ≈ 1.7167 — matches the existing thumbnails

/**
 * `focus` is expressed in relative terms of the source image (0..1).
 * The crop is centered horizontally on `focus.x` and vertically on `focus.y`.
 */
const GAMES = [
  {
    slug: '3d-darts',
    source: path.join(WEB_ROOT, 'Darts', 'docs', 'screenshot.png'),
    focus: { x: 0.5, y: 0.48 },
  },
  {
    slug: 'world-cup-90',
    source: path.join(WEB_ROOT, 'world-cup-90', 'docs', 'screenshot.png'),
    focus: { x: 0.5, y: 0.55 },
  },
  {
    slug: 'sniper-duel-1v1',
    source: path.join(WEB_ROOT, 'Sniper', 'docs', 'screenshot.png'),
    focus: { x: 0.5, y: 0.52 },
  },
];

async function buildThumb({ slug, source, focus }) {
  if (!fs.existsSync(source)) {
    console.warn(`⚠️  Missing source for "${slug}": ${source}`);
    return;
  }

  const image = sharp(source);
  const meta = await image.metadata();
  const srcW = meta.width;
  const srcH = meta.height;

  // Target crop ratio (16:9-ish). Scale the source so we can crop to it.
  const targetRatio = OUT_W / OUT_H;

  let cropW = srcW;
  let cropH = Math.round(srcW / targetRatio);

  if (cropH > srcH) {
    // Source is too tall for the ratio — crop width instead (fill horizontally).
    cropH = srcH;
    cropW = Math.round(srcH * targetRatio);
  }

  const left = Math.max(0, Math.min(srcW - cropW, Math.round(focus.x * srcW - cropW / 2)));
  const top = Math.max(0, Math.min(srcH - cropH, Math.round(focus.y * srcH - cropH / 2)));

  const outPath = path.join(ROOT, 'src', 'assets', 'images', `${slug}.webp`);

  await sharp(source)
    .extract({ left, top, width: cropW, height: cropH })
    .resize(OUT_W, OUT_H, { fit: 'fill', kernel: 'lanczos3' })
    .webp({ quality: 78, effort: 6 })
    .toFile(outPath);

  const stat = fs.statSync(outPath);
  console.log(
    `✓ ${slug.padEnd(18)} crop ${cropW}x${cropH} @ (${left},${top}) → ${OUT_W}x${OUT_H} webp ` +
      `(${(stat.size / 1024).toFixed(1)} kB)`
  );
}

console.log('🎯 Generating game thumbnails from local repos...');
for (const game of GAMES) {
  try {
    await buildThumb(game);
  } catch (err) {
    console.error(`✗ Failed for "${game.slug}":`, err.message);
  }
}
console.log('Done.');
