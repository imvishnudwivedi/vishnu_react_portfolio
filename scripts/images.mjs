// Converts the original photo and screenshots to small WebP files in public/.
// Usage: node scripts/images.mjs <photo.jpg> <old-site/assets/images>
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [photo, shots] = process.argv.slice(2);
if (!photo || !shots) throw new Error("Usage: node scripts/images.mjs <photo> <screenshots folder>");

await mkdir("public/sites", { recursive: true });
await sharp(photo).resize(1200, 1200).webp({ quality: 84 }).toFile("public/vishnu.webp");

const data = await readFile("src/data/profile.ts", "utf8");
const names = [...data.matchAll(/image: "([^"]+)"/g)].map((m) => m[1]);
await Promise.all(
  names.map((n) =>
    sharp(path.join(shots, `${n}.png`))
      .resize(640, 400, { fit: "cover", position: "top" })
      .webp({ quality: 72 })
      .toFile(`public/sites/${n}.webp`),
  ),
);
console.log(`Wrote the photo and ${names.length} screenshots`);
