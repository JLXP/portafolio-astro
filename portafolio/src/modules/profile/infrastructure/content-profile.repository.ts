import { getEntry } from 'astro:content';
import type { Lang } from '@/i18n';
import type { Profile } from '../domain/profile.entity';
import type { ProfileRepository } from '../domain/profile.repository';

export class ContentProfileRepository implements ProfileRepository {
  async get(lang: Lang): Promise<Profile> {
    const entry = await getEntry('profile', lang);
    if (!entry) throw new Error(`Falta src/content/profile/${lang}.json`);
    return entry.data;
  }
}
