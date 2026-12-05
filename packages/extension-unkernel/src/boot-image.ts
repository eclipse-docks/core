import { contributionRegistry, type Contribution } from '@eclipse-docks/core';

/** Contribution slot for aarch64 root images a machine can boot. */
export const UNKERNEL_IMAGES = 'unkernel.images';

/** Hardware a boot image asks for. Omitted fields use the package defaults. */
export interface BootImageHardware {
  /**
   * Least RAM this image boots with, in MiB.
   * When {@link maxMiB} is also set and the host cannot allocate it, the machine uses this size.
   * The kernel reads the size once at boot and does not grow it later.
   */
  initialMiB?: number;
  /**
   * RAM to allocate when the host can, in MiB.
   * Defaults to {@link initialMiB}.
   */
  maxMiB?: number;
  /**
   * CPUs to give an SMP kernel. Each one runs in its own thread.
   * A single-CPU kernel ignores this. Leave it unset to boot with one CPU.
   */
  cpus?: number;
  /**
   * Persistent data disk size in MiB.
   * The bundled template is {@link DEFAULT_DISK_MIB}, and a disk never shrinks, so a smaller value is rejected.
   * A larger value grows the disk the next time the machine starts.
   */
  diskMiB?: number;
}

export interface BootImageContribution extends Contribution {
  /** Stable id stored on the machine. Unique within {@link UNKERNEL_IMAGES}. */
  name: string;
  /** erofs or ext4 image URL. The browser reads it with range requests. */
  url: string;
  /** Hardware this image asks for. Omitted fields use the package defaults. */
  hardware?: BootImageHardware;
}

/** Guest RAM when an image does not say. */
export const DEFAULT_BOOT_MEMORY_MIB = 512;

/** Bundled data disk size. A requested size below this does not shrink the disk. */
export const DEFAULT_DISK_MIB = 4096;

const MIB = 1024 * 1024;

export interface BootMemoryRequest {
  memoryMiB: number;
  /** Tried, in order, when {@link memoryMiB} cannot be allocated. */
  memoryFallbackMiB?: number[];
}

const LEGACY_IMAGES: Record<string, string> = {
  alpine: 'unkernel.image.alpine',
  debian: 'unkernel.image.debian',
};

export function canonicalImageId(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || /[\s/\\]/.test(trimmed)) return null;
  return LEGACY_IMAGES[trimmed] ?? trimmed;
}

export function registerBootImage(image: BootImageContribution): void {
  if (!image.name || !image.url) throw new Error('A boot image needs a name and a url.');
  assertHardware(image.hardware);
  const taken = bootImages().some((item) => item.name === image.name);
  if (taken) return;
  contributionRegistry.registerContribution(UNKERNEL_IMAGES, image);
}

/** RAM passed to the kernel. `override` replaces the image field by field. */
export function bootMemory(image: BootImageContribution | undefined, override?: BootImageHardware): BootMemoryRequest {
  const hardware = mergedHardware(image?.hardware, override);
  const initial = whole(hardware?.initialMiB);
  const max = whole(hardware?.maxMiB);
  if (initial === undefined && max === undefined) return { memoryMiB: DEFAULT_BOOT_MEMORY_MIB };
  const floor = initial ?? max!;
  const ceiling = Math.max(floor, max ?? floor);
  if (ceiling === floor) return { memoryMiB: floor };
  return { memoryMiB: ceiling, memoryFallbackMiB: [floor] };
}

function assertHardware(hardware: BootImageHardware | undefined): void {
  if (!hardware) return;
  requireWhole(hardware.initialMiB, 'initialMiB', 'MiB');
  requireWhole(hardware.maxMiB, 'maxMiB', 'MiB');
  if (hardware.initialMiB !== undefined && hardware.maxMiB !== undefined && hardware.initialMiB > hardware.maxMiB) {
    throw new Error('initialMiB cannot be greater than maxMiB.');
  }
  requireWhole(hardware.cpus, 'cpus', 'CPUs');
  if (hardware.diskMiB !== undefined) {
    requireWhole(hardware.diskMiB, 'diskMiB', 'MiB');
    if (hardware.diskMiB < DEFAULT_DISK_MIB) throw new Error(`diskMiB must be at least ${DEFAULT_DISK_MIB}.`);
  }
}

/** CPU count passed to the kernel, or unset to keep the kernel's default of one. */
export function bootCpus(image: BootImageContribution | undefined, override?: BootImageHardware): number | undefined {
  return whole(mergedHardware(image?.hardware, override)?.cpus);
}

/** Data disk size in bytes, or unset to keep the bundled template size. */
export function bootDiskBytes(image: BootImageContribution | undefined, override?: BootImageHardware): number | undefined {
  const mib = whole(mergedHardware(image?.hardware, override)?.diskMiB);
  if (mib === undefined || mib < DEFAULT_DISK_MIB) return undefined;
  return mib * MIB;
}

/** Why a machine override cannot be stored. */
export function hardwareProblem(hardware: BootImageHardware | undefined): 'memory' | 'order' | 'cpus' | 'disk' | undefined {
  if (!hardware) return undefined;
  if (hardware.initialMiB !== undefined && whole(hardware.initialMiB) === undefined) return 'memory';
  if (hardware.maxMiB !== undefined && whole(hardware.maxMiB) === undefined) return 'memory';
  if (hardware.initialMiB !== undefined && hardware.maxMiB !== undefined && hardware.initialMiB > hardware.maxMiB) return 'order';
  if (hardware.cpus !== undefined && whole(hardware.cpus) === undefined) return 'cpus';
  if (hardware.diskMiB !== undefined && (whole(hardware.diskMiB) === undefined || hardware.diskMiB < DEFAULT_DISK_MIB)) return 'disk';
  return undefined;
}

/** Hardware saved on a machine. Drops fields that are not a positive whole number, and a max below the initial size. */
export function storedHardware(value: unknown): BootImageHardware | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const raw = value as BootImageHardware;
  const hardware: BootImageHardware = {};
  const initial = whole(raw.initialMiB);
  const max = whole(raw.maxMiB);
  if (initial !== undefined) hardware.initialMiB = initial;
  if (max !== undefined && (initial === undefined || initial <= max)) hardware.maxMiB = max;
  const cpus = whole(raw.cpus);
  if (cpus !== undefined) hardware.cpus = cpus;
  const disk = whole(raw.diskMiB);
  if (disk !== undefined && disk >= DEFAULT_DISK_MIB) hardware.diskMiB = disk;
  if (hardware.initialMiB === undefined && hardware.maxMiB === undefined && hardware.cpus === undefined && hardware.diskMiB === undefined) {
    return undefined;
  }
  return hardware;
}

function mergedHardware(base?: BootImageHardware, override?: BootImageHardware): BootImageHardware | undefined {
  if (!override) return base;
  return {
    initialMiB: override.initialMiB ?? base?.initialMiB,
    maxMiB: override.maxMiB ?? base?.maxMiB,
    cpus: override.cpus ?? base?.cpus,
    diskMiB: override.diskMiB ?? base?.diskMiB,
  };
}

function requireWhole(value: number | undefined, field: string, unit: string): void {
  if (value === undefined) return;
  if (!Number.isInteger(value) || value < 1) throw new Error(`${field} must be a whole number of ${unit}.`);
}

function whole(value: number | undefined): number | undefined {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 ? value : undefined;
}

export function bootImages(): BootImageContribution[] {
  return contributionRegistry.getContributions<BootImageContribution>(UNKERNEL_IMAGES)
    .filter((image) => typeof image.name === 'string' && image.name.length > 0 && typeof image.url === 'string' && image.url.length > 0);
}

export function bootImage(id: string): BootImageContribution | undefined {
  const name = canonicalImageId(id);
  if (!name) return undefined;
  return bootImages().find((image) => image.name === name);
}
