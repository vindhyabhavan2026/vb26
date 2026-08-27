import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = "C:\\Users\\heman\\Downloads\\Vindhya Bhawan\\vindhya png (1).png";
const pub = path.join(__dirname, "../public");

const tasks = [
  // Hero image — desktop (rendered at ~520px, 2x = 1040)
  { file: "logo-hero.webp",        size: 1040, quality: 85 },
  // Hero image — mobile (rendered at ~520px but loaded first on mobile)
  { file: "logo-hero-mobile.webp", size: 520,  quality: 82 },
  // Browser favicon
  { file: "icon-64.png",           size: 64,   png: true   },
  // Apple touch icon
  { file: "apple-touch-icon.png",  size: 180,  png: true   },
  // logo-512 used in schema / OG fallback
  { file: "logo-512.webp",         size: 512,  quality: 85 },
];

for (const t of tasks) {
  const out = path.join(pub, t.file);
  const img = sharp(src).resize(t.size, t.size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } });
  if (t.png) {
    await img.png({ compressionLevel: 9 }).toFile(out);
  } else {
    await img.webp({ quality: t.quality }).toFile(out);
  }
  console.log(`✓ ${t.file}  (${t.size}px)`);
}
console.log("All logo files written.");
