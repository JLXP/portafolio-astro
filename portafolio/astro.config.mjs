// @ts-check
import { defineConfig } from 'astro/config';

/**
 * URL pública del sitio. Se usa para RSS, enlaces canónicos y hreflang.
 * Defínela con la variable de entorno SITE_URL al desplegar.
 */
const site = process.env.SITE_URL ?? 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'never',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // El diseño muestra el código sin colorear, sobre la superficie del tema.
    syntaxHighlight: false,
  },
});
