import { ContentProjectRepository } from './infrastructure/content-project.repository';
import type { ProjectRepository } from './domain/project.repository';

export type { Project, ProjectArt, ProjectLinks } from './domain/project.entity';
export type { ProjectRepository } from './domain/project.repository';

export const projectRepository: ProjectRepository = new ContentProjectRepository();
