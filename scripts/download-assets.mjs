import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const ASSETS = {
  // Fonts (Beausite Classic from Framer)
  fonts: [
    { url: 'https://framerusercontent.com/assets/baACEtAZp9kYJq59uyXk29tfjUE.woff2', dest: 'public/fonts/beausite-classic-medium.woff2' },
    { url: 'https://framerusercontent.com/assets/Wqw1c5sXED5xQCM8PaZ7f1elFuw.woff2', dest: 'public/fonts/beausite-classic-regular.woff2' },
    { url: 'https://framerusercontent.com/assets/YDCWfdCkSc7C2mn3RfnQRFI4A.woff2', dest: 'public/fonts/beausite-classic-bold.woff2' },
  ],
  // Images from framerusercontent.com
  images: [
    { url: 'https://framerusercontent.com/images/rd6RC3C2g354mvaTXc22Z8hsrkI.png', dest: 'public/images/person-1.png' },
    { url: 'https://framerusercontent.com/images/BjnduoVw73i89zvx0jvqhBI6pY.png', dest: 'public/images/person-2.png' },
    { url: 'https://framerusercontent.com/images/sVDqVYB6apEiCQWv3SUiu02DuE.jpg', dest: 'public/images/person-3.jpg' },
    { url: 'https://framerusercontent.com/images/vdlaU7hXYvHA03hPLaBqE2TMTIA.jpg', dest: 'public/images/person-4.jpg' },
    { url: 'https://framerusercontent.com/images/9q6atfyxUQWgbbNEpOcKeKHVMo8.png', dest: 'public/images/person-5.png' },
    { url: 'https://framerusercontent.com/images/aoiJOJb5U9lPHiXQOrywfzn8ftQ.png', dest: 'public/images/person-6.png' },
    { url: 'https://framerusercontent.com/images/qsqwQqO5XlCp5ZWs7hJuiL0Y.png', dest: 'public/images/person-7.png' },
    { url: 'https://framerusercontent.com/images/ytblsBi2O0C6jtd1PYCTXAczI.jpg', dest: 'public/images/katie-dill.jpg' },
    { url: 'https://framerusercontent.com/images/ILvJ4Wz4i6yJ8F12oB7DbSiYhI.png', dest: 'public/images/hero-abstract-1.png' },
    { url: 'https://framerusercontent.com/images/Y17kfOh7TupWV6ZJtedjCYEJdY.svg', dest: 'public/images/designer-fund-logo.svg' },
    { url: 'https://framerusercontent.com/images/eWzRIfEJPlH6vawgNr4VqjA7e8E.svg', dest: 'public/images/foundation-capital-logo.svg' },
    { url: 'https://i.ytimg.com/vi_webp/hoAse4DybPY/maxresdefault.webp', dest: 'public/images/video-thumbnail.webp' },
    // Favicon
    { url: 'https://framerusercontent.com/images/YeBg4KhukpeFDQRc7qUySaNCzM4.png', dest: 'public/seo/favicon.png' },
    { url: 'https://framerusercontent.com/images/LYZGuKjYSwOjtebGnDa0R1K1zg.png', dest: 'public/seo/apple-touch-icon.png' },
  ],
  videos: [
    // Hero intro (plays once then transitions to loop)
    { url: 'https://framerusercontent.com/assets/11fQjZ8SBLFtf9GDiGqEbzqKI8.webm', dest: 'public/videos/hero-intro.webm' },
    // Hero loop (loops after intro)
    { url: 'https://framerusercontent.com/assets/60TSo4WrKzA27Mp4KCDTmVbhc.webm', dest: 'public/videos/hero-loop.webm' },
    // Chapter section videos (left-column abstract art)
    { url: 'https://framerusercontent.com/assets/GxhkDLcDBfujafaVJCiFKoxE.webm', dest: 'public/videos/chapter-tools.webm' },
    { url: 'https://framerusercontent.com/assets/lL79Fmd1Pvt2WDRdt11xdoPD3Uw.webm', dest: 'public/videos/chapter-craft.webm' },
    { url: 'https://framerusercontent.com/assets/n4xIX9MPpD5lGFog1WLZ2I2UQyY.webm', dest: 'public/videos/chapter-teams.webm' },
    { url: 'https://framerusercontent.com/assets/4RQvaMC0xNnbs7f7MQ6hG63i2pM.webm', dest: 'public/videos/hero-about.webm' },
  ],
};

async function download(url, destRelative) {
  const dest = join(ROOT, destRelative);
  const dir = dirname(dest);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  if (existsSync(dest)) { console.log(`  skip: ${destRelative}`); return; }
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = await res.arrayBuffer();
    writeFileSync(dest, Buffer.from(buf));
    console.log(`  ✓ ${destRelative}`);
  } catch (e) {
    console.error(`  ✗ ${destRelative}: ${e.message}`);
  }
}

async function main() {
  console.log('Downloading fonts...');
  for (const f of ASSETS.fonts) await download(f.url, f.dest);

  console.log('\nDownloading images...');
  // Batch 4 at a time
  const imgs = ASSETS.images;
  for (let i = 0; i < imgs.length; i += 4) {
    await Promise.all(imgs.slice(i, i+4).map(img => download(img.url, img.dest)));
  }
  console.log('\nDownloading videos...');
  const vids = ASSETS.videos;
  for (const v of vids) await download(v.url, v.dest);

  console.log('\nDone!');
}

main();
