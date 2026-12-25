import { getCollection } from 'astro:content';
import type { Lang } from '@/i18n';
import type { Translations } from '@/modules/shared/domain/localized-entity';
import type { Project } from '../domain/project.entity';
import type { ProjectRepository } from '../domain/project.repository';
import { toProject } from './project.mapper';

export class ContentProjectRepository implements ProjectRepository {
  async getAll(lang: Lang): Promise<Project[]> {
    const entries = await getCollection(
      'projects',
      ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft),
    );
    return entries.map(toProject).sort((a, b) => a.order - b.order);
  }

  async getBySlug(lang: Lang, slug: string): Promise<Project | undefined> {
    const projects = await this.getAll(lang);
    return projects.find((project) => project.slug === slug);
  }

  async getTranslations(key: string): Promise<Translations<Project>> {
    const entries = await getCollection('projects', ({ id }) => id.endsWith(`/${key}`));
    return Object.fromEntries(entries.map(toProject).map((project) => [project.lang, project]));
  }
}
