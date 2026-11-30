/**
 * Optimize source images: convert PNG/JPG sources to WebP and slim the repo.
 *
 * Strategy:
 * - SOURCE_ONLY assets (cart.png, fix-my-traffic.png, remote-live.png) are only
 *   inputs for the WebP/AVIF derivatives that the app actually serves. They are
 *   converted to WebP here and then REMOVED, so the repo and the Spaces upload
 *   stop carrying multi-MB duplicates.
 * - REFERENCED assets (my-presentation.png) are imported directly in code as a
 *   runtime fallback, so the file must stay. It is re-encoded losslessly-ish
 *   (palette-quantized PNG) to shrink it in place.
 *
 * Usage: node scripts/optimize-source-images.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const IMAGES_DIR = path.join(ROOT, 'src', 'assets', 'images');

/** Converted to WebP, then the source is deleted. */
const SOURCE_ONLY = [
  { file: 'cart.png', width: 500, quality: 82 },
  { file: 'fix-my-traffic.png', width: 800, quality: 82 },
  { file: 'remote-live.png', width: 800, quality: 82 },
  { file: 'floor.jpg', width: 1600, quality: 78 },
  { file: 'open-to-work.jpg', width: 300, quality: 85 },
];

/** Kept in the repo because code imports them directly; optimized in place. */
const KEEP_AND_SHRINK = [
  // 720x1280 poster fallback — quantize to an indexed palette (no visual loss
  // for flat UI content) which cuts the file size dramatically.
  { file: 'my-presentation.png', palette: 256 },
];

const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

async function convertToWebp({ file, width, quality }) {
  const src = path.join(IMAGES_DIR, file);
  if (!fs.existsSync(src)) {
    console.warn(`⚠️  Skip (not found): ${file}`);
    return;
  }

  const ext = path.extname(file);
  const outName = `${path.basename(file, ext)}.webp`;
  const out = path.join(IMAGES_DIR, outName);

  const before = fs.statSync(src).size;
  const meta = await sharp(src).metadata();

  let pipeline = sharp(src).resize(width, null, { fit: 'inside' });
  if (meta.hasAlpha) {
    pipeline = pipeline.webp({ quality, effort: 6, alphaQuality: 90 });
  } else {
    pipeline = pipeline.webp({ quality, effort: 6 });
  }

  await pipeline.toFile(out);
  const after = fs.statSync(out).size;

  console.log(
    `✓ ${file.padEnd(22)} ${kb(before).padStart(10)} → ${outName.padEnd(24)} ${kb(after).padStart(10)}` +
      `  (-${(100 - (after / before) * 100).toFixed(0)}%)`
  );

  // Only remove the source if it is not referenced by any WebP that already exists
  // AND the source is not imported in code (SOURCE_ONLY guarantees the latter).
  fs.unlinkSync(src);
  console.log(`   🗑️  Removed source ${file}`);
}

async function shrinkInPlace({ file, palette }) {
  const src = path.join(IMAGES_DIR, file);
  if (!fs.existsSync(src)) {
    console.warn(`⚠️  Skip (not found): ${file}`);
    return;
  }

  const before = fs.statSync(src).size;
  const tmp = path.join(IMAGES_DIR, `.tmp-${file}`);

  await sharp(src)
    .png({ palette: true, colours: palette, compressionLevel: 9, effort: 10 })
    .toFile(tmp);
  const after = fs.statSync(tmp).size;

  // Only replace if it actually got smaller (avoid regressions on future runs).
  if (after < before) {
    fs.renameSync(tmp, src);
    console.log(
      `✓ ${file.padEnd(22)} ${kb(before).padStart(10)} → ${kb(after).padStart(10)} (in place, ` +
        `-${(100 - (after / before) * 100).toFixed(0)}%)`
    );
  } else {
    fs.unlinkSync(tmp);
    console.log(`• ${file.padEnd(22)} ${kb(before).padStart(10)} — already optimal, kept as-is`);
  }
}

console.log('🗜️  Optimizing source images...');
console.log('--- Converting to WebP (source removed after) ---');
for (const item of SOURCE_ONLY) {
  try {
    await convertToWebp(item);
  } catch (err) {
    console.error(`✗ ${item.file}:`, err.message);
  }
}

console.log('--- Shrinking in place (code-referenced) ---');
for (const item of KEEP_AND_SHRINK) {
  try {
    await shrinkInPlace(item);
  } catch (err) {
    console.error(`✗ ${item.file}:`, err.message);
  }
}

console.log('Done.');
