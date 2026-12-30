import type { ImageMetadata } from 'astro';

type Files = Record<string, { default: ImageMetadata }>;

const trips = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);
const gallery = import.meta.glob<{ default: ImageMetadata }>(
  '../content/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const sorted = (files: Files) =>
  Object.keys(files)
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
    .flatMap((path) => files[path]?.default ?? []);

/** Fotos de src/assets/photos/<carpeta>, en orden alfabético. Vacío si todavía no hay ninguna. */
export const photosOf = (folder: string): ImageMetadata[] =>
  sorted(
    Object.fromEntries(
      Object.entries(trips).filter(([path]) => path.includes(`/photos/${folder}/`)),
    ),
  );

/** Las mismas fotos, buscadas por su nombre sin extensión. */
export const photosByName = (folder: string): Map<string, ImageMetadata> =>
  new Map(
    Object.entries(trips)
      .filter(([path]) => path.includes(`/photos/${folder}/`))
      .map(([path, file]) => [path.replace(/^.*\/|\.\w+$/g, ''), file.default]),
  );

/** Fotos de src/content/gallery, para el carrusel de la portada. */
export const galleryPhotos = sorted(gallery);
