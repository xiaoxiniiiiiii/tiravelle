import { readdir, unlink } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const directory = path.resolve('public/products');
const files = (await readdir(directory)).filter((file) => file.endsWith('.png'));
for (const file of files) {
  const source = path.join(directory, file);
  const target = path.join(directory, `${path.parse(file).name}.webp`);
  await sharp(source).webp({ quality: 86, effort: 5 }).toFile(target);
  await unlink(source);
}
console.log(`Converted ${files.length} product images to WebP.`);
