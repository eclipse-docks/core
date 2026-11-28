import { Skill } from '@strands-agents/sdk/vended-plugins/skills';
import { listSkillContributions } from '../skills/skills';
import { resolveSkill } from '../skills/skills-resolve';

/** Skill names must be lowercase alphanumeric + hyphens (Agent Skills spec). */
function sanitizeSkillName(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || 'skill';
}

/** Resolve SYSTEM_SKILLS contributions into Strands {@link Skill} instances. */
export async function skillsFromContributions(): Promise<Skill[]> {
  const skills: Skill[] = [];
  const seen = new Set<string>();

  for (const contribution of listSkillContributions()) {
    try {
      const resolved = await resolveSkill(contribution);
      const name = sanitizeSkillName(resolved.name || contribution.name);
      if (seen.has(name)) continue;
      seen.add(name);
      const description = (resolved.description || contribution.label || name).trim() || name;
      const instructions = resolved.body.trim() || description;
      skills.push(new Skill({ name, description, instructions }));
    } catch {
      // Skip invalid contributions; AgentSkills would warn similarly.
    }
  }

  return skills;
}
