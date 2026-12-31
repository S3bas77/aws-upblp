import { BRAND, type BrandColor, NIGHT } from './catalog.ts';
import { SHAPE_NAMES, SHAPES, type Shape } from './shapes.ts';

export interface Tile {
  x: number;
  y: number;
  fill: string;
  ink: string;
  shape: Shape;
  /** El ícono por el que se cambia al animarse. */
  next: Shape;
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
    ? [...new Set([BRAND[color], BRAND.lilac, BRAND.purple, BRAND.cream])]
    : [BRAND.purple, BRAND.lilac, BRAND.green, BRAND.cream];
  const tiles: Tile[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const isFilled = random() < density;
      // Ningún ícono, antes o después de cambiar, repite los de sus vecinos.
      const near = tiles.filter((tile) => Math.abs(tile.x - x) + Math.abs(tile.y - y) === 1);
      const beyond = tiles.find((tile) => tile.y === y && tile.x === x - 2);
      const used = new Set(near.flatMap((tile) => [tile.shape, tile.next]));
      if (beyond) used.add(beyond.shape);
      const free = SHAPE_NAMES.filter((name) => !used.has(name));
      const [shape] = free.splice(Math.floor(random() * free.length), 1);
      const next = free[Math.floor(random() * free.length)];
      // Todo ícono va en un cuadro de color, distinto al de sus vecinos.
      const fills = colors.filter((name) => !near.some((tile) => tile.fill === name));
      const fill = fills[Math.floor(random() * fills.length)];
      if (!isFilled || !fill || !shape || !next) continue;
      tiles.push({ x, y, shape, next, fill, ink: NIGHT });
    }
  }
  return tiles;
}

export interface LooseTile extends Tile {
  /** Hacia dónde se desliza para esconderse detrás de un vecino. Sin él, se queda quieto. */
  hide?: { x: number; y: number } | undefined;
}

const SIDES = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
  { x: -1, y: 0 },
];

/**
 * Cuadros sueltos, más juntos hacia la derecha, para los encabezados. Los que se esconden van
 * primero: así se dibujan debajo del vecino que los tapa.
 */
export function looseMosaic(options: Omit<MosaicOptions, 'density'>): LooseTile[] {
  const random = seededRandom(`${options.seed}-suelto`);
  const tiles = mosaic({ ...options, density: 1 });
  const fixed = new Set(
    tiles.filter(({ x }) => random() < 0.12 + (0.45 * x) / (options.columns - 1)),
  );
  const movers = tiles.flatMap((tile): LooseTile[] => {
    if (fixed.has(tile) || random() > 0.6) return [];
    const hide = SIDES.find((side) =>
      [...fixed].some(({ x, y }) => x === tile.x + side.x && y === tile.y + side.y),
    );
    return hide ? [{ ...tile, hide }] : [];
  });
  return [...movers, ...fixed];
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
