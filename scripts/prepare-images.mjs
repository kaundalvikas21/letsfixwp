import { createHash, randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

// Build once, serve static files on the very first request. Keep the originals
// for future edits, and don't regenerate unchanged sizes on every dev restart.
const out = "public/responsive";
await mkdir(out, { recursive: true });
// Drop partial writes from an interrupted run.
for (const file of await readdir(out)) if (file.endsWith(".tmp")) await rm(out + "/" + file);
const manifest = {};
const inputs = ["hero-illustrations", "site_images", "previews", "screens", "videos"];
const files = [];
for (const folder of inputs) {
  for (const file of await readdir("public/" + folder, { recursive: true })) {
    if (/\.(png|jpe?g|webp)$/i.test(file)) files.push(folder + "/" + file.replaceAll("\\", "/"));
  }
}

// Encode every width under its final name only once complete, so an
// interrupted run never leaves a truncated file that later runs would trust.
// A unique temp name also lets two identical sources encode side by side.
async function encode(source, widths, format, quality, keepOriginalAt) {
  const hash = createHash("sha256").update(source).update(`${format}-${quality}-v1`).digest("hex").slice(0, 16);
  const candidates = [];
  for (const w of widths) {
    const name = `${hash}-${w}.${format}`;
    const dest = out + "/" + name;
    if (!existsSync(dest)) {
      const tmp = `${dest}.${randomUUID()}.tmp`;
      if (w === keepOriginalAt) await writeFile(tmp, source);
      else await sharp(source).resize(w).toFormat(format, { quality }).toFile(tmp);
      await rename(tmp, dest);
    }
    candidates.push(`/responsive/${name} ${w}w`);
  }
  return candidates.join(", ");
}

async function prepare(file) {
  const source = await readFile("public/" + file);
  const { width } = await sharp(source).metadata();
  const illustration = file.startsWith("hero-illustrations/");
  const widths = illustration ? [240, 320, 480, 560, 750, 900, 1080] : [360, 480, 640, 800, 960, 1080, 1360];
  const sizes = [...widths.filter(w => w < width * .93), width];
  // AVIF saves most on the large, opaque paintings, with WebP as the fallback
  // for browsers without it. Transparent cut-outs stay WebP only, and small
  // screenshot text gets a higher quality.
  const painting = /^(site_images|videos)\//.test(file);
  // Keep the original pixels at maximum size for transparent hero artwork.
  const keepOriginalAt = illustration && file.endsWith(".webp") ? width : 0;
  const entry = { srcSet: await encode(source, sizes, "webp", painting || illustration ? 75 : 87, keepOriginalAt) };
  if (painting) entry.avif = await encode(source, sizes, "avif", 54, 0);
  manifest["/" + file] = entry;
}

// Bound peak memory on small build machines.
for (let i = 0; i < files.length; i += 4) {
  await Promise.all(files.slice(i, i + 4).map(prepare));
}
const sorted = Object.fromEntries(Object.keys(manifest).sort().map(key => [key, manifest[key]]));
await writeFile(out + "/images.json", JSON.stringify(sorted));
console.log(`Prepared responsive images for ${files.length} originals`);
