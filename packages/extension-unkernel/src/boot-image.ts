import { contributionRegistry, type Contribution } from '@eclipse-docks/core';

/** Contribution slot for aarch64 root images a machine can boot. */
export const UNKERNEL_IMAGES = 'unkernel.images';

export interface BootImageContribution extends Contribution {
  /** Stable id stored on the machine. Unique within {@link UNKERNEL_IMAGES}. */
  name: string;
  /** erofs or ext4 image URL. The browser reads it with range requests. */
  url: string;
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
  const taken = bootImages().some((item) => item.name === image.name);
  if (taken) return;
  contributionRegistry.registerContribution(UNKERNEL_IMAGES, image);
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
