import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

/** Fotos de src/assets/photos/<carpeta>, en orden alfabético. Vacío si todavía no hay ninguna. */
export const photosOf = (folder: string): ImageMetadata[] =>
  Object.keys(files)
    .filter((path) => path.includes(`/photos/${folder}/`))
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))
    .flatMap((path) => files[path]?.default ?? []);
