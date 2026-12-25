import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/config/site';
import { LOCALE_META, routes, useTranslations, type Lang } from '@/i18n';
import { postRepository, tagLabelKey } from '../index';

/** Respuesta RSS con las notas de un idioma. */
export const createRssFeed = async (lang: Lang, context: APIContext) => {
  const t = useTranslations(lang);
  const posts = await postRepository.getAll(lang);

  return rss({
    title: `${SITE.brand} · ${t('blog.title')}`,
    description: t('blog.description'),
    site: context.site ?? context.url.origin,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.pubDate,
      link: routes.post(lang, post.slug),
      categories: [t(tagLabelKey(post.tag))],
    })),
    customData: `<language>${LOCALE_META[lang].htmlLang}</language>`,
  });
};
