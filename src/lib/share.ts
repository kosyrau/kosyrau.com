// A print (grey and alpha, from scripts/art.mjs) as a picture for link previews: 1200 by 630, the day theme's ink on its paper.
import sharp from 'sharp';

const paper = [0xe6, 0xdb, 0xc7];
const ink = [0x06, 0x2b, 0x8a];
const [w, h] = [1200, 630];

export async function sharePicture(file: string) {
  // the bottom of the print is kept: a cover's scene sits in its lower two thirds
  const px = await sharp(file).resize(w, h, { position: 'south' }).toColourspace('srgb').ensureAlpha().raw().toBuffer();
  const out = Buffer.alloc(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    const a = Math.max(0, px[i * 4 + 3] - px[i * 4]) / 255; // the day theme's rule (Base.astro, #print): dark is ink, light is clear
    for (let c = 0; c < 3; c++) out[i * 3 + c] = paper[c] + (ink[c] - paper[c]) * a;
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}
