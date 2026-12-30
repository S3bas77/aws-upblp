import { BRAND, type BrandColor, NIGHT } from './catalog.ts';
import { SHAPE_NAMES, SHAPES, type Shape } from './shapes.ts';

export interface Tile {
  x: number;
  y: number;
  fill: string;
  ink: string;
  shape: Shape;
}

interface MosaicOptions {
  seed: string;
  columns: number;
  rows: number;
  /** Share of cells that receive a block, from 0 to 1. */
  density: number;
  /** El color que domina. Sin él, se reparten todos. */
  color?: BrandColor | undefined;
}

/** Same seed, same picture: covers and social images must not change between builds. */
export function mosaic({ seed, columns, rows, density, color }: MosaicOptions): Tile[] {
  const random = seededRandom(seed);
  const colors: string[] = color
    ? [BRAND[color], BRAND[color], BRAND.lilac]
    : [BRAND.purple, BRAND.lilac, BRAND.purple, BRAND.green];
  const tiles: Tile[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const isFilled = random() < density;
      const vivid = colors[Math.floor(random() * colors.length)];
      const shape = SHAPE_NAMES[Math.floor(random() * SHAPE_NAMES.length)];
      const isSolid = random() < 0.65;
      if (!isFilled || !vivid || !shape) continue;
      tiles.push({ x, y, shape, fill: isSolid ? vivid : NIGHT, ink: isSolid ? NIGHT : vivid });
    }
  }
  return tiles;
}

/** El mismo dibujo como SVG suelto, para las imágenes sociales. */
export const mosaicSvg = (options: MosaicOptions): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${options.columns * 100} ${options.rows * 100}">${mosaic(
    options,
  )
    .map(
      ({ x, y, fill, ink, shape }) =>
        `<g transform="translate(${x * 100} ${y * 100})"><path fill="${fill}" d="M0 0h100v100H0z"/><path fill="${ink}" d="${SHAPES[shape]}"/></g>`,
    )
    .join('')}</svg>`;

/** Mulberry32 seeded with an FNV-1a hash. */
function seededRandom(seed: string): () => number {
  let state = 2166136261;
  for (const character of seed) {
    state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
