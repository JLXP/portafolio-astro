import type { ImageMetadata } from 'astro';
import type { LocalizedEntity } from '@/modules/shared/domain/localized-entity';

/** Composiciones de arte provisional mientras no hay capturas reales. */
export const PROJECT_ART = ['project-1', 'project-2', 'project-3'] as const;

export type ProjectArt = (typeof PROJECT_ART)[number];

export interface ProjectLinks {
  site?: string;
  code?: string;
}

export interface Project extends LocalizedEntity {
  title: string;
  summary: string;
  tagline: string;
  technologies: string[];
  role: string;
  period: string;
  team: string;
  links: ProjectLinks;
  challenge: string;
  decisions: string;
  outcome: string;
  cover?: ImageMetadata;
  screenshots: ImageMetadata[];
  art: ProjectArt;
  order: number;
}
