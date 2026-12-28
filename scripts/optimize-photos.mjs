// Turns the college's original pictures into responsive WebP files plus a size/blur manifest.
// Usage: npm run photos -- /path/to/originals   (originals are never modified)
import { readFile, writeFile, mkdir, access, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) { console.error("Usage: npm run photos -- /path/to/originals"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
const catalog = JSON.parse(await readFile(path.join(root, "src/data/photo-catalog.json"), "utf8"));
const files = await readdir(source);
const manifest = {}, missing = [];
const exists = (file) => access(file).then(() => true, () => false);

async function convert({ file, slug, lift }) {
  const match = files.find((name) => name.includes(file));
  if (!match) { missing.push(`${slug} (${file})`); return; }
  // One decode at reduced size, then every variant is made from that copy. "lift" brightens dark indoor shots.
  let first = sharp(await readFile(path.join(source, match))).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).flatten({ background: "#fff" });
  if (lift) first = sharp(await first.png({ compressionLevel: 0 }).toBuffer()).gamma(1, lift).modulate({ saturation: 1.06 });
  const { data, info } = await first.raw().toBuffer({ resolveWithObject: true });
  const base = () => sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
  const steps = [480, 960, 1440, 2000].filter((w) => w < info.width);
  const widths = [...steps, ...(info.width - (steps.at(-1) ?? 0) > 60 ? [info.width] : [])];
  const target = path.join(root, "public/images", slug);
  await mkdir(path.dirname(target), { recursive: true });
  for (const width of widths) {
    const out = `${target}-${width}.webp`;
    if (!(await exists(out))) await base().resize({ width }).webp({ quality: 78 }).toFile(out);
  }
  const blur = await base().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[slug] = { w: info.width, h: info.height, widths, blur: `data:image/webp;base64,${blur.toString("base64")}` };
}

const queue = [...catalog];
await Promise.all(Array.from({ length: 4 }, async () => { for (let item = queue.shift(); item; item = queue.shift()) await convert(item); }));
const ordered = Object.fromEntries(catalog.filter(({ slug }) => manifest[slug]).map(({ slug }) => [slug, manifest[slug]]));
await writeFile(path.join(root, "src/data/photo-manifest.json"), JSON.stringify(ordered, null, 1) + "\n");
console.log(`${Object.keys(ordered).length} photos written`);
if (missing.length) { console.error(`Missing originals:\n${missing.join("\n")}`); process.exit(1); }
