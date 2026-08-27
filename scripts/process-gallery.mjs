import sharp from "sharp";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = "C:\\Users\\heman\\Downloads\\Vindhya Bhawan\\extracted_photos";
const outDir = path.join(__dirname, "../public/gallery");

// All 17 DSC photos with SEO-friendly output names
const images = [
  { src: "DSC02650.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-01.webp" },
  { src: "DSC02651.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-02.webp" },
  { src: "DSC02652.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-03.webp" },
  { src: "DSC02653.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-04.webp" },
  { src: "DSC02654.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-05.webp" },
  { src: "DSC02655.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-06.webp" },
  { src: "DSC02656.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-07.webp" },
  { src: "DSC02657.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-08.webp" },
  { src: "DSC02658.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-09.webp" },
  { src: "DSC02659.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-10.webp" },
  { src: "DSC02660.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-11.webp" },
  { src: "DSC02661.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-12.webp" },
  { src: "DSC02662.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-13.webp" },
  { src: "DSC02663.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-14.webp" },
  { src: "DSC02664.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-15.webp" },
  { src: "DSC02665.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-16.webp" },
  { src: "DSC02666.JPG", out: "vindhya-bhavan-vegetarian-food-abu-dhabi-17.webp" },
];

fs.mkdirSync(outDir, { recursive: true });

for (const img of images) {
  const srcPath = path.join(srcDir, img.src);
  const outPath = path.join(outDir, img.out);
  await sharp(srcPath)
    .resize(1200, null, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(outPath);
  const stat = fs.statSync(outPath);
  console.log(`✓ ${img.out}  (${Math.round(stat.size / 1024)} KB)`);
}
console.log(`\nAll ${images.length} gallery images written to public/gallery/`);
