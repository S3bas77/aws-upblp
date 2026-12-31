import { describe, expect, it } from 'vitest';
import en from '../../src/i18n/en.json';
import es from '../../src/i18n/es.json';
import { fill } from '../../src/i18n/index.ts';
import { ROUTES } from '../../src/i18n/routes.ts';
import { NIGHT } from '../../src/lib/catalog.ts';
import { formatDate, formatDeadline } from '../../src/lib/format.ts';
import { looseMosaic, mosaic } from '../../src/lib/mosaic.ts';

/** Lists every text as "path: placeholders", so lists of different sizes also differ. */
const shape = (value: unknown, path = ''): string[] =>
  typeof value === 'string'
    ? [`${path}: ${[...value.matchAll(/\{\w+\}/g)].map(String).sort().join()}`]
    : Object.entries(value as object).flatMap(([key, child]) => shape(child, `${path}.${key}`));

describe('translations', () => {
  it('given both languages, when compared, then keys, list sizes and placeholders match', () => {
    expect(shape(en)).toEqual(shape(es));
  });

  it('given the route table, when read, then no address repeats', () => {
    const paths = Object.values(ROUTES).flatMap(({ es, en }) => [es, en]);
    expect(new Set(paths).size).toBe(paths.length);
  });
});

describe('fill', () => {
  it('given a value that looks like a placeholder, when filled, then it is not filled again', () => {
    expect(fill('{a} {b}', { a: '{b}', b: 'x' })).toBe('{b} x');
  });

  it('given a missing value, when filled, then keeps the placeholder visible', () => {
    expect(fill('Hi {name}', {})).toBe('Hi {name}');
  });
});

describe('dates', () => {
  it('given a late night in La Paz, when formatted, then keeps the local day', () => {
    expect(formatDate(new Date('2027-02-14T03:30:00Z'), 'es')).toBe('13 de febrero de 2027');
  });

  it('given an AWS deadline, when formatted, then shows the Pacific day', () => {
    const deadline = new Date('2027-01-24T23:59:00-08:00');
    expect(formatDeadline(deadline, 'es')).toBe('24 de enero de 2027');
  });
});

describe('mosaic', () => {
  const options = { seed: 'game-day', columns: 8, rows: 6, density: 0.5 };

  it('given the same seed, when drawn twice, then the picture is the same', () => {
    expect(mosaic(options)).toEqual(mosaic(options));
  });

  it('given any picture, when icons swap, then no neighbours ever share an icon', () => {
    const tiles = mosaic({ seed: 'vecinos', columns: 24, rows: 8, density: 1 });
    const repeated = tiles.filter((a) =>
      tiles.some(
        (b) =>
          Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1 &&
          [a.shape, a.next].some((shape) => shape === b.shape || shape === b.next),
      ),
    );
    expect(tiles).toHaveLength(24 * 8);
    expect(repeated).toEqual([]);
    expect(tiles.filter(({ fill }) => fill === NIGHT)).toEqual([]);
  });

  it('given another seed, when drawn, then the picture changes', () => {
    expect(mosaic(options)).not.toEqual(mosaic({ ...options, seed: 'charla' }));
  });
});

describe('looseMosaic', () => {
  it('hides every moving tile behind one that stays still', () => {
    for (const seed of ['start-upb', 'builder', 'team', 'guide', 'events', 'faq']) {
      const tiles = looseMosaic({ seed, columns: 5, rows: 6 });
      const fixed = tiles.filter(({ hide }) => !hide);
      const movers = tiles.filter(({ hide }) => hide);
      expect(movers.length).toBeGreaterThan(2);
      expect(tiles.slice(0, movers.length)).toEqual(movers);
      for (const { x, y, hide } of movers) {
        expect(
          fixed.some((tile) => tile.x === x + (hide?.x ?? 0) && tile.y === y + (hide?.y ?? 0)),
        ).toBe(true);
      }
    }
  });
});
