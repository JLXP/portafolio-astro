import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { POST_TAGS } from '@/modules/blog/domain/post.entity';
import { PROJECT_ART } from '@/modules/projects/domain/project.entity';

/**
 * Convención de archivos: `src/content/<colección>/<idioma>/<clave>.md`.
 * La <clave> es la misma en todos los idiomas y conecta las traducciones.
 * `urlSlug` es el slug público, traducido en cada idioma.
 */

const urlSlug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Usa minúsculas, números y guiones.');

/** Imagen con variante para tema claro y oscuro. */
const themedImage = ({ image }: SchemaContext) => z.object({ light: image(), dark: image() });

const blog = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/blog' }),
  schema: (context) =>
    z.object({
      title: z.string(),
      urlSlug,
      /** Resumen corto para listas. */
      description: z.string(),
      /** Resumen largo para la entrada destacada. Por defecto, `description`. */
      summary: z.string().optional(),
      pubDate: z.coerce.date(),
      tag: z.enum(POST_TAGS),
      cover: themedImage(context),
      /** Portada ancha del artículo. Por defecto, `cover`. */
      hero: themedImage(context).optional(),
      /** Fuerza el tiempo de lectura; si no, se calcula del texto. */
      readingMinutes: z.number().int().positive().optional(),
      /** Cierre "Lo que aprendí". */
      takeaway: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      urlSlug,
      /** Dos líneas para la tarjeta: problema y resultado. */
      summary: z.string(),
      /** Frase bajo el título del caso. */
      tagline: z.string(),
      technologies: z.array(z.string()).min(1),
      role: z.string(),
      period: z.string(),
      team: z.string(),
      links: z
        .object({ site: z.url().optional(), code: z.url().optional() })
        .default({}),
      challenge: z.string(),
      decisions: z.string(),
      outcome: z.string(),
      /** Captura real del proyecto. Mientras no exista se usa `art`. */
      cover: image().optional(),
      screenshots: z.array(image()).max(2).optional(),
      art: z.enum(PROJECT_ART),
      order: z.number().int(),
      draft: z.boolean().default(false),
    }),
});

const profile = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/profile' }),
  schema: z.object({
    headline: z.string(),
    intro: z.string(),
    about: z.string(),
    technologies: z.array(z.string()),
    experience: z.array(
      z.object({
        role: z.string(),
        company: z.string(),
        period: z.string(),
        achievement: z.string(),
      }),
    ),
  }),
});

export const collections = { blog, projects, profile };
