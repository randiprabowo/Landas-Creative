import { z } from 'astro/zod';
import rawTeam from './team.json';

const text = z.string().trim().min(1);
const work = z.object({ title: text, description: text });

export const team = z.object({
  eyebrow: text,
  title: text,
  description: text,
  members: z.array(z.object({
    name: text,
    role: text,
    bio: text,
    location: text.optional(),
    visible: z.boolean().default(false),
    photo: z.object({ src: text, alt: text, permissionConfirmed: z.boolean().default(false) }).optional(),
    skills: z.array(text).default([]),
    experience: z.array(work).default([]),
    training: z.array(text).default([]),
    personalWork: z.array(work).default([]),
    profileLink: z.object({ label: text, url: z.url({ protocol: /^https$/ }) }).optional(),
  })).default([]),
}).parse(rawTeam);
