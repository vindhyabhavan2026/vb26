const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const SRC = 'C:/Users/heman/Downloads/Vidhya Bhawan Handover/Vidhya Bhawan Handover/client_images_to_be_posted';
const DST = path.join(__dirname, 'public/client-images');

fs.mkdirSync(DST, { recursive: true });

const images = [
  ['Dish 5..jpg.jpeg',   'vindhya-bhavan-masala-dosa-abu-dhabi',         'hero-lead',    { width: 1200, height: 900 }],
  ['Dish 3..jpg.jpeg',   'vindhya-bhavan-veg-biryani-copper-abu-dhabi',  'hero-cluster', { width: 800,  height: 600 }],
  ['Dish 4.jpg.jpg.jpeg','vindhya-bhavan-vegetarian-thali-abu-dhabi',    'hero-cluster', { width: 800,  height: 600 }],
  ['Dish 1..jpg.jpeg',   'vindhya-bhavan-veg-hakka-noodles-abu-dhabi',   'gallery',      { width: 800,  height: 600 }],
  ['Dish 2..jpg.jpeg',   'vindhya-bhavan-masala-sizzler-abu-dhabi',      'gallery',      { width: 800,  height: 600 }],
  ['WhatsApp Image 2026-05-20 at 21.28.13.jpeg', 'vindhya-bhavan-pav-bhaji-abu-dhabi', 'gallery', { width: 800, height: 600 }],
];

async function processAll() {
  for (const [src, slug, role, crop] of images) {
    const srcPath = path.join(SRC, src);
    const outPath = path.join(DST, slug + '.webp');
    const sizeBefore = fs.statSync(srcPath).size;
    try {
      await sharp(srcPath)
        .normalise()
        .modulate({ saturation: 1.05 })
        .resize(crop.width, crop.height, { fit: 'cover', position: 'centre' })
        .webp({ quality: 85 })
        .toFile(outPath);
      const sizeAfter = fs.statSync(outPath).size;
      console.log(`OK [${role}] ${slug}.webp  ${(sizeBefore/1024).toFixed(0)}KB -> ${(sizeAfter/1024).toFixed(0)}KB`);
    } catch(e) {
      console.error(`FAIL ${src}: ${e.message}`);
    }
  }
}
processAll();
