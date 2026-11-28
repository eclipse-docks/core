import { z } from 'zod';

const attachmentRefSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  mime: z.string().optional(),
  kind: z.enum(['text', 'image']).optional(),
});

/** Application-owned snapshot payload (`v: 1`). */
export const chatAppDataSchema = z.object({
  v: z.literal(1),
  title: z.string(),
  specialistMode: z.enum(['plan', 'build', 'explore', 'general', 'compact', 'title', 'summary']),
  attachments: z.array(attachmentRefSchema).default([]),
  kind: z.enum(['turn', 'checkpoint']).optional(),
  label: z.string().optional(),
  createdAt: z.number().optional(),
});

export type ChatAppData = z.infer<typeof chatAppDataSchema>;
export type ChatAttachmentRef = z.infer<typeof attachmentRefSchema>;

export function parseChatAppData(value: unknown): ChatAppData {
  return chatAppDataSchema.parse(value);
}

export function safeParseChatAppData(value: unknown): ChatAppData | null {
  const result = chatAppDataSchema.safeParse(value);
  return result.success ? result.data : null;
}
