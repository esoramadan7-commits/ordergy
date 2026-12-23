// node tools-photos.mjs name picture.png : prepares a photo for the site (public/photos/name.webp + a tiny blurred backdrop)
import sharp from 'sharp'; const [, , n, f] = process.argv; const m = await sharp(f).metadata();
await sharp(f).resize({ width: Math.min(m.width, m.width > m.height ? 1920 : 1200) }).webp({ quality: 78, effort: 6 }).toFile(`public/photos/${n}.webp`); await sharp(f).resize({ width: 96 }).blur(3).webp({ quality: 60 }).toFile(`public/photos/${n}-bg.webp`); console.log(n, m.width, m.height);
