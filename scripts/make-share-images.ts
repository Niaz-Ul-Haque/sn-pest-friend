import { existsSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { PHONE_NUMBER } from '../constants/contact.ts';
import { PEST_PHOTOS } from '../content/photos.ts';

const WIDTH = 1200;
const HEIGHT = 630;
const PANEL_WIDTH = 420;

const escapeXml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

mkdirSync('public/images/og', { recursive: true });
const logo = await sharp('public/images/logo.png').resize({ width: PANEL_WIDTH - 100 }).toBuffer();
const redraw = process.argv.includes('--all');

for (const [photo, { credit }] of Object.entries(PEST_PHOTOS)) {
  const target = `public/images/og/${photo}.jpg`;
  if (existsSync(target) && !redraw) continue;
  const picture = await sharp(`public/images/pests/${photo}.webp`).resize(WIDTH - PANEL_WIDTH, HEIGHT, { fit: 'cover' }).toBuffer();
  const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${PANEL_WIDTH}" height="${HEIGHT}" font-family="Outfit, Segoe UI, sans-serif">
    <rect y="${HEIGHT - 12}" width="${PANEL_WIDTH}" height="12" fill="#8cc63f"/>
    <text x="50" y="390" font-size="44" font-weight="600" fill="#003a22">${PHONE_NUMBER}</text>
    <text x="50" y="${HEIGHT - 58}" font-size="15" fill="#4a5a50"><tspan x="50">${escapeXml(credit.author.split(', ')[0])}</tspan><tspan x="50" dy="20">${credit.license}</tspan></text>
  </svg>`);
  await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: '#ffffff' } })
    .composite([{ input: picture, left: PANEL_WIDTH, top: 0 }, { input: text, left: 0, top: 0 }, { input: logo, left: 50, top: 190 }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(target);
}
