import type { Lang } from '@/i18n';
import type { Translations } from '@/modules/shared/domain/localized-entity';
import type { Project } from './project.entity';

export interface ProjectRepository {
  /** Proyectos publicados, en el orden definido en el contenido. */
  getAll(lang: Lang): Promise<Project[]>;
  getBySlug(lang: Lang, slug: string): Promise<Project | undefined>;
  getTranslations(key: string): Promise<Translations<Project>>;
}
