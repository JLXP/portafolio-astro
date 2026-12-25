import type { Lang } from '@/i18n';
import type { Profile } from './profile.entity';

export interface ProfileRepository {
  get(lang: Lang): Promise<Profile>;
}
