/**
 * Deja las fotos listas para publicar: máximo 1600 px y sin la ubicación que guarda el celular.
 *   npm run photo                         revisa todas las fotos del sitio, en su mismo formato
 *   npm run photo -- <original> <destino> copia una foto; el destino define el formato
 */
import { globSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const MAX = 1600;
const [source, target] = process.argv.slice(2);

async function clean(from: string, to: string) {
  const photo = sharp(await readFile(from))
    .rotate()
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true });
  if (/\.png$/i.test(to)) photo.png();
  else if (/\.webp$/i.test(to)) photo.webp({ quality: 85 });
  else photo.jpeg({ quality: 82, mozjpeg: true });
  const { data, info } = await photo.toBuffer({ resolveWithObject: true });
  await writeFile(to, data);
  console.log(`${to}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);
}

if (source) {
  if (!target || !/\.(jpe?g|png|webp)$/i.test(target)) {
    throw new Error('Uso: npm run photo -- <original> <src/.../nombre.jpg|jpeg|png|webp>');
  }
  await clean(source, target);
} else {
  const photos = globSync('src/{assets/photos,content}/**/*.*').filter((path) =>
    /\.(jpe?g|png|webp)$/i.test(path),
  );
  for (const path of photos) {
    const { exif, xmp, width, height } = await sharp(await readFile(path)).metadata();
    if (exif || xmp || Math.max(width, height) > MAX) await clean(path, path);
  }
  console.log(`${photos.length} foto(s) revisadas.`);
}
