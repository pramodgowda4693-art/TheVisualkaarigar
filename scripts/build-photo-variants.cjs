const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const sharp = require("sharp");

const mediaRoot = path.resolve("public/media");
const config = [
  { directory: "projects", ext: ".webp", widths: [480, 800, 1280] },
  { directory: "projects", ext: ".jpg", widths: [480, 800, 1280] },
  { directory: "thumbs", ext: ".webp", widths: [240, 480] },
  { directory: "studio", ext: ".jpg", widths: [480, 800, 1280, 1600] },
  { directory: "preview", ext: ".webp", widths: [480, 800, 1280] },
];

async function variantsFor(source, widths) {
  const input = await fs.readFile(source);
  const hash = crypto.createHash("sha256").update(input).update("tvk-v1").digest("hex").slice(0, 16);
  const metadata = await sharp(input).metadata();
  const rotated = metadata.orientation >= 5 && metadata.orientation <= 8;
  const width = rotated ? metadata.height : metadata.width;
  const height = rotated ? metadata.width : metadata.height;
  const candidates = [...new Set([...widths.filter(value => value < width), width])];
  const formats = { avif: [], webp: [] };
  for (const size of candidates) {
    for (const format of Object.keys(formats)) {
      const filename = `${hash}-${size}.${format}`;
      const destination = path.join(mediaRoot, "responsive", filename);
      let bytes;
      try {
        bytes = (await fs.stat(destination)).size;
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        const encoder = sharp(input).autoOrient().resize({ width: size }).toColourspace("srgb");
        const buffer = await encoder.toFormat(format, format === "avif" ? { quality: 61, effort: 3 } : { quality: 83 }).toBuffer();
        await fs.writeFile(destination, buffer);
        bytes = buffer.length;
      }
      if (bytes < input.length || path.extname(source) !== ".webp") formats[format].push(`/media/responsive/${filename} ${size}w`);
    }
  }
  if (path.extname(source) === ".webp") {
    const url = "/media/" + path.relative(mediaRoot, source).split(path.sep).join("/");
    if (!formats.webp.some(entry => entry.endsWith(` ${width}w`))) formats.webp.push(`${url} ${width}w`);
    if (!formats.avif.some(entry => entry.endsWith(` ${width}w`))) formats.avif = [];
  }
  return { width, height, avif: formats.avif.join(", "), webp: formats.webp.join(", ") };
}

async function main() {
  await fs.mkdir(path.join(mediaRoot, "responsive"), { recursive: true });
  const manifest = {};
  for (const { directory, ext, widths } of config) {
    const folder = path.join(mediaRoot, directory);
    const entries = new Set(await fs.readdir(folder, { recursive: true }));
    // Most projects already have WebP masters. Only encode JPEG-only frames here.
    const files = [...entries].filter(file => file.endsWith(ext) &&
      !(directory === "projects" && ext === ".jpg" && entries.has(file.slice(0, -4) + ".webp"))).sort();
    for (let start = 0; start < files.length; start += 4) {
      await Promise.all(files.slice(start, start + 4).map(async file => {
        const source = path.join(folder, file);
        const key = "/media/" + directory + "/" + file.split(path.sep).join("/");
        manifest[key] = await variantsFor(source, widths);
      }));
    }
  }
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await fs.writeFile(path.resolve("lib/generated-photo-variants.json"), JSON.stringify(sorted, null, 2) + "\n");
  console.log(`Responsive sizes prepared for ${Object.keys(sorted).length} photographs.`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
