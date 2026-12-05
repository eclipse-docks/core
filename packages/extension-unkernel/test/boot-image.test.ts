import { afterEach, describe, expect, it } from 'vitest';
import { contributionRegistry } from '@eclipse-docks/core';
import { DEFAULT_DISK_MIB, UNKERNEL_IMAGES, bootCpus, bootDiskBytes, bootImage, bootImages, bootMemory, hardwareProblem, registerBootImage, storedHardware } from '../src/boot-image';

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

  it('stores the RAM an image asks for', () => {
    registerBootImage({
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { initialMiB: 256, maxMiB: 1024 },
    });
    expect(bootImage('test.image.ecl')?.hardware).toEqual({ initialMiB: 256, maxMiB: 1024 });
  });

  it('rejects RAM that is not a positive whole number of MiB', () => {
    expect(() => registerBootImage({
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { initialMiB: 0 },
    })).toThrow(/initialMiB/);
    expect(() => registerBootImage({
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { maxMiB: 1.5 },
    })).toThrow(/maxMiB/);
    expect(() => registerBootImage({
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { initialMiB: 1024, maxMiB: 256 },
    })).toThrow(/initialMiB cannot be greater than maxMiB/);
    expect(() => registerBootImage({
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { cpus: 0 },
    })).toThrow(/cpus/);
    expect(() => registerBootImage({
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { diskMiB: 1024 },
    })).toThrow(/diskMiB must be at least 4096/);
  });

  it('stores the CPU count an image asks for', () => {
    registerBootImage({
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { cpus: 2 },
    });
    expect(bootCpus(bootImage('test.image.ecl'))).toBe(2);
    expect(bootCpus(undefined)).toBeUndefined();
  });
});

describe('boot memory', () => {
  it('asks for 512 MiB when the image does not say', () => {
    expect(bootMemory(undefined)).toEqual({ memoryMiB: 512 });
    expect(bootMemory({ name: 'test.image.ecl', label: 'Alpine ECL', url: '/images/ecl.erofs' })).toEqual({ memoryMiB: 512 });
  });

  it('asks for the ceiling and falls back to the floor', () => {
    const image = { name: 'test.image.ecl', label: 'Alpine ECL', url: '/images/ecl.erofs', hardware: { initialMiB: 256, maxMiB: 1024 } };
    expect(bootMemory(image)).toEqual({ memoryMiB: 1024, memoryFallbackMiB: [256] });
  });

  it('uses a single size when only one bound is set', () => {
    const image = { name: 'test.image.ecl', label: 'Alpine ECL', url: '/images/ecl.erofs' };
    expect(bootMemory({ ...image, hardware: { initialMiB: 768 } })).toEqual({ memoryMiB: 768 });
    expect(bootMemory({ ...image, hardware: { maxMiB: 768 } })).toEqual({ memoryMiB: 768 });
    expect(bootMemory({ ...image, hardware: { initialMiB: 512, maxMiB: 512 } })).toEqual({ memoryMiB: 512 });
  });

  it('lets a machine replace the image hardware field by field', () => {
    const image = {
      name: 'test.image.ecl',
      label: 'Alpine ECL',
      url: '/images/ecl.erofs',
      hardware: { initialMiB: 256, maxMiB: 1024, cpus: 2 },
    };
    expect(bootMemory(image, { maxMiB: 2048 })).toEqual({ memoryMiB: 2048, memoryFallbackMiB: [256] });
    expect(bootCpus(image, { cpus: 4 })).toBe(4);
    expect(bootCpus(image, { initialMiB: 512 })).toBe(2);
    expect(bootDiskBytes(image)).toBeUndefined();
    expect(bootDiskBytes(image, { diskMiB: 8192 })).toBe(8192 * 1024 * 1024);
    expect(bootDiskBytes(image, { diskMiB: 1024 })).toBeUndefined();
  });

  it('keeps only usable hardware from a saved machine', () => {
    expect(storedHardware({ initialMiB: 256, maxMiB: 128, cpus: 2, diskMiB: 8192 })).toEqual({ initialMiB: 256, cpus: 2, diskMiB: 8192 });
    expect(storedHardware({ initialMiB: 0, cpus: 1.5, diskMiB: 1024 })).toBeUndefined();
    expect(hardwareProblem({ initialMiB: 1024, maxMiB: 256 })).toBe('order');
    expect(hardwareProblem({ cpus: 0 })).toBe('cpus');
    expect(hardwareProblem({ diskMiB: DEFAULT_DISK_MIB - 1 })).toBe('disk');
    expect(hardwareProblem({ initialMiB: 256, maxMiB: 512, cpus: 2, diskMiB: DEFAULT_DISK_MIB })).toBeUndefined();
  });
});
