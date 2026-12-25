import type { CollectionEntry } from 'astro:content';
import { parseEntryId } from '@/modules/shared/infrastructure/entry-id';
import type { Project } from '../domain/project.entity';

export const toProject = (entry: CollectionEntry<'projects'>): Project => {
  const { lang, key } = parseEntryId(entry.id);
  const { data } = entry;

  return {
    id: entry.id,
    key,
    lang,
    slug: data.urlSlug,
    title: data.title,
    summary: data.summary,
    tagline: data.tagline,
    technologies: data.technologies,
    role: data.role,
    period: data.period,
    team: data.team,
    links: data.links,
    challenge: data.challenge,
    decisions: data.decisions,
    outcome: data.outcome,
    cover: data.cover,
    screenshots: data.screenshots ?? [],
    art: data.art,
    order: data.order,
  };
};
