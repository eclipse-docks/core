import { ImageBlock, TextBlock, type ContentBlock, type ImageFormat } from '@strands-agents/sdk';
import {
  decodeDataUrl,
  isSvgAttachment,
  toFileRefPart,
  userContentFromParts,
} from '../attachments/attachments';
import type { MessagePart, SessionAttachment } from '../types';

const IMAGE_FORMATS = new Set<ImageFormat>(['png', 'jpg', 'jpeg', 'gif', 'webp']);

function imageFormat(mime: string | undefined, name: string): ImageFormat | null {
  const fromMime = (mime ?? '').toLowerCase().replace(/^image\//, '').split(';')[0]?.trim() ?? '';
  if (fromMime === 'jpg' || fromMime === 'jpeg' || fromMime === 'pjpeg') return 'jpeg';
  if (IMAGE_FORMATS.has(fromMime as ImageFormat)) return fromMime as ImageFormat;
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'jpg' || ext === 'jpeg') return 'jpeg';
  if (IMAGE_FORMATS.has(ext as ImageFormat)) return ext as ImageFormat;
  return null;
}

/** Vision ImageBlock when the attachment has raster bytes the model can see. */
export function visionImageBlock(stored: SessionAttachment): ImageBlock | null {
  if (stored.kind !== 'image' || isSvgAttachment(stored) || !stored.dataUrl) return null;
  const format = imageFormat(stored.mime, stored.name);
  if (!format) return null;
  const decoded = decodeDataUrl(stored.dataUrl);
  if (!decoded?.bytes.length) return null;
  return new ImageBlock({ format, source: { bytes: decoded.bytes } });
}

/**
 * Build the Strands user-turn content for a prompt: attachment catalog text plus
 * inline vision images for raster attachments published on this turn.
 */
export function buildInvokeContent(text: string, published: SessionAttachment[] = []): ContentBlock[] {
  const parts: MessagePart[] = [];
  if (text.trim()) parts.push({ type: 'text', text });
  for (const attachment of published) {
    parts.push(toFileRefPart(attachment));
  }

  const catalog = userContentFromParts(parts);
  const catalogText = typeof catalog === 'string' ? catalog : '';
  const blocks: ContentBlock[] = [];
  if (catalogText) blocks.push(new TextBlock(catalogText));

  for (const attachment of published) {
    const image = visionImageBlock(attachment);
    if (image) blocks.push(image);
  }

  if (!blocks.length) blocks.push(new TextBlock(' '));
  return blocks;
}
