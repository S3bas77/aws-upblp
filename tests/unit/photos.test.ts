import { globSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

const photos = globSync('src/{assets/photos,content}/**/*.*').filter((path) =>
  /\.(jpe?g|png|webp)$/i.test(path),
);

describe('photos', () => {
  it.runIf(photos.length === 0)('there are none yet', () => {});

  it.each(photos)('%s has no location data and a sensible size', async (path) => {
    const { exif, xmp, width, height } = await sharp(path).metadata();
    expect({ hasMetadata: Boolean(exif ?? xmp) }).toEqual({ hasMetadata: false });
    expect(Math.max(width, height)).toBeLessThanOrEqual(1600);
  });
});
