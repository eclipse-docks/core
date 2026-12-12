import type { SpecialistRole } from '../types';
import { planDocumentGuide } from '../tools/plan-file';

export type SystemPromptEnhancer = (
  prompt: string,
  ctx: { role: SpecialistRole; goal: string; sessionId: string },
) => string | Promise<string>;

export function systemPromptFor(
  role: string,
  goal: string,
  opts: { hasAttachments?: boolean; projectFolder?: string } = {},
): string {
  const base = 'You are a specialist in the Eclipse Docks AI runtime. Be concise.';
  const replyRule =
    'After tools finish, write a short human-friendly final reply (what you did and the outcome). Do not paste tool arguments, stdout, JSON, or command logs — those already appear in the UI details panel.';
  const attachmentRule = opts.hasAttachments ? 'Do not connect a folder to find attachments.' : '';
  const pathRule = opts.projectFolder
    ? `Workspace paths are under ${opts.projectFolder}/.`
    : 'Workspace paths start with a connected root name, such as Folder/file.';
  const preamble = [base, replyRule, attachmentRule, pathRule].filter(Boolean).join(' ');
  switch (role) {
    case 'plan':
      return `${preamble}\nMode: PLAN. The only write is create_plan, once this turn. ${planDocumentGuide()} After the file is written, answer in chat with one short sentence that names the file and do not restate the plan. Goal: ${goal}`;
    case 'explore':
      return `${preamble}\nMode: EXPLORE (read-only). Use shell verbs marked (r). Do not run verbs marked (w). Goal: ${goal}`;
    case 'build':
      return `${preamble}\nMode: BUILD. Implement the goal using tools when needed. When the goal is to implement a *.plan.md file, read that plan once, load the one skill those files need, then create or update each file under # Files in this turn. Do not revise the plan, and do not list or re-read once you have it. When the user instead asks to change behavior, revise that same plan file first, paraphrased in correct language with typos fixed, then update the implementation so the plan still holds. Do not create a different plan file, and do not leave the plan describing the old behavior. Goal: ${goal}`;
    default:
      return `${preamble}\nGoal: ${goal}`;
  }
}
