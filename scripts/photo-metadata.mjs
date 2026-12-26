/**
 * Regenerates src/data/photos.json (aspect ratio + average colour of every
 * photo), which the travel pages use to lay photos out before they load.
 * Run after adding a post: node --env-file=.env.local scripts/photo-metadata.mjs
 */
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const POSTS = 'src/app/blog/(posts)';
const OUT = 'src/data/photos.json';
const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const known = JSON.parse(fs.readFileSync(OUT, 'utf8'));

const jobs = [];
const result = {};
for (const slug of fs.readdirSync(POSTS)) {
  const file = path.join(POSTS, slug, 'page.mdx');
  if (!fs.existsSync(file)) continue;
  const mdx = fs.readFileSync(file, 'utf8');
  if (!/category: 'Travel'/.test(mdx)) continue;
  const inline = [...mdx.matchAll(/!\[[^\]]*\]\(\/[^/]+\/([^ )]+)/g)];
  const listed = [
    ...(mdx.match(/images: \[([\s\S]*?)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g),
  ];
  result[slug] = {};
  for (const name of new Set([...inline, ...listed].map((m) => m[1]))) {
    result[slug][name] = known[slug]?.[name] ?? null;
    if (!result[slug][name]) jobs.push([slug, name]);
  }
}

async function worker() {
  for (let job; (job = jobs.pop()); ) {
    const [slug, name] = job;
    const id = encodeURI(`${slug}/${name.replace(/\.(png|jpe?g|webp)$/i, '')}`);
    const res = await fetch(
      `https://res.cloudinary.com/${cloud}/image/upload/f_jpg,q_70,w_320,h_320,c_limit/portfolio/public/${id}`
    );
    if (!res.ok) {
      console.warn(`skipped ${slug}/${name}: HTTP ${res.status}`);
      delete result[slug][name];
      continue;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    const { width, height } = await sharp(buffer).metadata();
    const pixel = await sharp(buffer).resize(1, 1).raw().toBuffer();
    const hex = [...pixel]
      .slice(0, 3)
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('');
    result[slug][name] = [+(width / height).toFixed(3), `#${hex}`];
  }
}
await Promise.all(Array.from({ length: 12 }, worker));

const json = JSON.stringify(result, null, 1).replace(
  /\[\s+([\d.]+),\s+("[^"]+")\s+\]/g,
  '[$1, $2]'
);
fs.writeFileSync(OUT, json + '\n');
console.log('wrote', OUT);
