import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';
import chip from '../assets/brand/chip.svg?raw';
import { BRAND, type BrandColor, CREAM, NIGHT } from './catalog.ts';
import { mosaicSvg } from './mosaic.ts';
import { site } from './site.ts';

interface OgImage {
  seed: string;
  title: string;
  detail?: string | undefined;
  color?: BrandColor | undefined;
}

type Style = Record<string, string | number>;
interface Node {
  type: string;
  props: {
    style: Style;
    children?: string | Node[];
    src?: string;
    width?: number;
    height?: number;
  };
}

const WIDTH = 1200;
const HEIGHT = 630;
const CELL = 135;
const COLUMNS = 3;
const BAR = 90;

// Satori no lee woff2, así que la fuente de las imágenes sociales va aparte.
const font = readFile('src/assets/fonts/ubuntu-sans-mono-700.ttf');

const box = (style: Style, children?: string | Node[]): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, ...(children !== undefined && { children }) },
});

const image = (svg: string, width: number, height: number): Node => ({
  type: 'img',
  props: {
    style: {},
    width,
    height,
    src: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
  },
});

export async function renderOgImage({
  seed,
  title,
  detail,
  color,
}: OgImage): Promise<Uint8Array<ArrayBuffer>> {
  const accent = BRAND[color ?? 'purple'];
  const tiles = mosaicSvg({ seed, columns: COLUMNS, rows: 4, density: 0.7, color });

  const svg = await satori(
    box(
      {
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        background: NIGHT,
        color: CREAM,
      },
      [
        box({ flexGrow: 1 }, [
          box({ flexGrow: 1, flexDirection: 'column', justifyContent: 'center', padding: 64 }, [
            box(
              { fontSize: title.length > 45 ? 54 : 70, lineHeight: 1.1, letterSpacing: '-0.03em' },
              title,
            ),
            ...(detail ? [box({ marginTop: 28, fontSize: 32, color: BRAND.lilac }, detail)] : []),
          ]),
          box({ width: CELL * COLUMNS, height: HEIGHT - BAR, flexShrink: 0 }, [
            image(tiles, CELL * COLUMNS, CELL * 4),
          ]),
        ]),
        box({ height: BAR, fontSize: 28, background: accent, color: NIGHT, alignItems: 'center' }, [
          box({ padding: '0 20px 0 32px' }, [image(chip.replace('currentColor', NIGHT), 46, 46)]),
          box({ flexGrow: 1 }, 'AWS Student Builder Group UPB · La Paz'),
          box({ padding: '0 32px' }, new URL(site.url).host),
        ]),
      ],
    ) as Parameters<typeof satori>[0],
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [{ name: 'Ubuntu Sans Mono', data: await font, weight: 700, style: 'normal' }],
    },
  );
  return new Uint8Array(await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer());
}
