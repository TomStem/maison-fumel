// Creates the small WebP thumbnails (public/images/thumbs/**) and the size lookup
// (app/data/photo-meta.json) used by the photo grids and the lightbox.
// The original photos are only read, never changed. Run with `npm run thumbs`.
import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import { dirname, join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');
const sourceDirs = ['images/huis', 'images/region'];
const thumbDir = 'images/thumbs';
const longSide = 1000;

// Only photos: the PNGs in these folders are illustrations used elsewhere.
const isPhoto = (name) => /\.(webp|jpe?g)$/i.test(name);

const meta = {};

for (const dir of sourceDirs) {
  const files = (await readdir(join(publicDir, dir))).filter(isPhoto).sort();

  for (const file of files) {
    const { name, ext } = parse(file);
    // 43-poolhouse-bbq exists as .jpeg and .webp: the WebP one is the photo in use
    if (ext !== '.webp' && files.includes(`${name}.webp`)) continue;

    const src = `/${dir}/${file}`;
    const thumbSrc = `/${thumbDir}/${dir.replace('images/', '')}/${name}.webp`;
    const input = join(publicDir, src);
    const output = join(publicDir, thumbSrc);

    // Dimensions as displayed (EXIF orientation applied)
    const info = await sharp(input).metadata();
    const swapped = (info.orientation ?? 1) >= 5;
    const width = swapped ? info.height : info.width;
    const height = swapped ? info.width : info.height;

    const outputStat = await stat(output).catch(() => null);
    const inputStat = await stat(input);
    if (!outputStat || outputStat.mtimeMs < inputStat.mtimeMs) {
      await mkdir(dirname(output), { recursive: true });
      await sharp(input)
        .rotate()
        .resize({ width: longSide, height: longSide, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 72 })
        .toFile(output);
      console.log(`thumb  ${thumbSrc}`);
    }

    const thumbInfo = await sharp(output).metadata();
    meta[src] = {
      width,
      height,
      thumb: thumbSrc,
      thumbWidth: thumbInfo.width,
      thumbHeight: thumbInfo.height,
    };
  }
}

await mkdir(join(root, 'app/data'), { recursive: true });
await writeFile(join(root, 'app/data/photo-meta.json'), `${JSON.stringify(meta, null, 2)}\n`);
console.log(`${Object.keys(meta).length} photos in app/data/photo-meta.json`);
