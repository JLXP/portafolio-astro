import { ContentProfileRepository } from './infrastructure/content-profile.repository';
import type { ProfileRepository } from './domain/profile.repository';

export type { Experience, Profile } from './domain/profile.entity';
export type { ProfileRepository } from './domain/profile.repository';

export const profileRepository: ProfileRepository = new ContentProfileRepository();
