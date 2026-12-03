import { afterEach, describe, expect, it } from 'vitest';
import { contributionRegistry } from '@eclipse-docks/core';
import { UNKERNEL_IMAGES, bootImage, bootImages, registerBootImage } from '../src/boot-image';

const NAMES = ['unkernel.image.alpine', 'test.image.ecl'];

afterEach(() => {
  for (const name of NAMES) contributionRegistry.unregisterContribution(UNKERNEL_IMAGES, name);
});

describe('boot images', () => {
  it('registers an image other extensions can boot', () => {
    registerBootImage({ name: 'test.image.ecl', label: 'Alpine ECL', url: '/images/ecl.erofs' });
    expect(bootImage('test.image.ecl')?.url).toBe('/images/ecl.erofs');
    expect(bootImages().filter((image) => image.name === 'test.image.ecl')).toHaveLength(1);

    registerBootImage({ name: 'test.image.ecl', label: 'again', url: '/other.erofs' });
    expect(bootImage('test.image.ecl')?.url).toBe('/images/ecl.erofs');
  });

  it('keeps machines saved with the old alpine id', () => {
    registerBootImage({ name: 'unkernel.image.alpine', label: 'Alpine', url: '/unkernel/alpine.erofs' });
    expect(bootImage('alpine')?.label).toBe('Alpine');
  });
});
