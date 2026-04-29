/**
 * Off Scr!pt — Image Processor
 * Generates gritty, stylized flicker frames from raw lookbook assets.
 * Uses sharp for performance. Applies: grain, contrast boost, vignette, desaturate variants.
 */

import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const INPUT_DIR = path.join(ROOT, 'public/images/lookbook');
const OUTPUT_DIR = path.join(ROOT, 'public/images/processed_flicker');

// Noise overlay SVG — simulates film grain
function grainSVG(opacity, seed) {
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000">
  <filter id="noise">
    <feTurbulence type="fractalNoise" baseFrequency="${0.65 + seed * 0.05}" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
    <feBlend in="SourceGraphic" mode="overlay"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#noise)" opacity="${opacity}"/>
</svg>`);
}

// Vignette overlay — darkens edges for cinematic feel
function vignetteSVG(intensity) {
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000">
  <radialGradient id="v" cx="50%" cy="50%" r="70%">
    <stop offset="0%" stop-color="black" stop-opacity="0"/>
    <stop offset="100%" stop-color="black" stop-opacity="${intensity}"/>
  </radialGradient>
  <rect width="100%" height="100%" fill="url(#v)"/>
</svg>`);
}

async function processImage(inputPath, outputPath, variant) {
  const base = sharp(inputPath).resize(800, 1000, { fit: 'cover', position: 'center' });

  switch (variant) {
    case 'raw':
      // Slight contrast boost only
      await base.modulate({ brightness: 1.0, saturation: 0.9 })
        .linear(1.15, -10)
        .jpeg({ quality: 88 })
        .toFile(outputPath);
      break;

    case 'grain-heavy':
      // High grain + high contrast — most brutal
      await base
        .modulate({ brightness: 0.95, saturation: 0.7 })
        .linear(1.25, -15)
        .composite([
          { input: grainSVG(0.45, 0), blend: 'overlay' },
          { input: vignetteSVG(0.5), blend: 'multiply' }
        ])
        .jpeg({ quality: 82 })
        .toFile(outputPath);
      break;

    case 'mono':
      // Full desaturate + heavy grain — editorial black/white
      await base
        .grayscale()
        .linear(1.3, -20)
        .composite([
          { input: grainSVG(0.35, 1), blend: 'overlay' },
          { input: vignetteSVG(0.6), blend: 'multiply' }
        ])
        .jpeg({ quality: 85 })
        .toFile(outputPath);
      break;

    case 'warm':
      // Slight warm tint + grain
      await base
        .modulate({ brightness: 1.05, saturation: 1.1, hue: 10 })
        .linear(1.1, -5)
        .composite([
          { input: grainSVG(0.25, 2), blend: 'soft-light' },
          { input: vignetteSVG(0.35), blend: 'multiply' }
        ])
        .jpeg({ quality: 88 })
        .toFile(outputPath);
      break;

    case 'cold':
      // Cool, desaturated, high contrast
      await base
        .modulate({ brightness: 0.9, saturation: 0.5, hue: -15 })
        .linear(1.35, -25)
        .composite([
          { input: grainSVG(0.3, 3), blend: 'overlay' },
          { input: vignetteSVG(0.55), blend: 'multiply' }
        ])
        .jpeg({ quality: 85 })
        .toFile(outputPath);
      break;

    default:
      await base.jpeg({ quality: 88 }).toFile(outputPath);
  }
}

async function main() {
  if (!existsSync(OUTPUT_DIR)) {
    await mkdir(OUTPUT_DIR, { recursive: true });
  }

  const files = (await readdir(INPUT_DIR)).filter(f =>
    /\.(jpg|jpeg|png|webp)$/i.test(f)
  );

  console.log(`Found ${files.length} source images. Generating flicker frames...`);

  const variants = ['raw', 'grain-heavy', 'mono', 'warm', 'cold'];
  const generated = [];

  for (const file of files) {
    const inputPath = path.join(INPUT_DIR, file);
    const baseName = path.basename(file, path.extname(file))
      .replace(/\s+/g, '_')
      .replace(/[^a-zA-Z0-9_-]/g, '');

    for (const variant of variants) {
      const outputName = `${baseName}_${variant}.jpg`;
      const outputPath = path.join(OUTPUT_DIR, outputName);

      try {
        await processImage(inputPath, outputPath, variant);
        generated.push(`/images/processed_flicker/${outputName}`);
        process.stdout.write('.');
      } catch (err) {
        console.error(`\nFailed: ${file} [${variant}] — ${err.message}`);
      }
    }
  }

  console.log(`\n\nGenerated ${generated.length} flicker frames.`);

  // Write the manifest for the app to import
  const manifestPath = path.join(ROOT, 'src/data/flicker-manifest.json');
  const { mkdir: mkdirSync } = await import('fs/promises');
  await mkdirSync(path.dirname(manifestPath), { recursive: true });
  await (await import('fs/promises')).writeFile(
    manifestPath,
    JSON.stringify({ frames: generated }, null, 2)
  );
  console.log('Wrote flicker-manifest.json');
}

main().catch(console.error);
