# Portafolio · Javier Xool

Sitio personal (portafolio + blog) construido con **Astro 7** y **TypeScript estricto**, a partir del diseño de Figma *Portafolio · Javier Xool*: versión clara/oscura, español/inglés y móvil.

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # tipos (astro check)
npm run build     # check + build estático en dist/
```

Define `SITE_URL` al desplegar (RSS, canonical y hreflang): `SITE_URL=https://tu-dominio.com npm run build`.

## Arquitectura

Separación por **módulos de negocio** (screaming architecture) y, dentro de cada uno, **capas** al estilo de Clean Architecture: las vistas dependen de contratos del dominio, no de cómo se obtiene el contenido.

```text
src/
├── modules/                    # Un módulo por concepto del negocio
│   ├── blog/
│   │   ├── domain/             # Entidad Post + contrato PostRepository (sin Astro)
│   │   ├── infrastructure/     # Implementación con Content Collections, mapper, RSS
│   │   ├── components/         # UI propia del módulo (PostCard, BlogExplorer, TOC…)
│   │   └── index.ts            # Barrel: tipos públicos + instancia del repositorio
│   ├── projects/               # Misma estructura
│   ├── profile/                # Perfil: titular, sobre mí, experiencia
│   └── shared/                 # Tipos de dominio compartidos (ThemedImage, LocalizedEntity)
├── views/                      # Páginas compuestas, reutilizadas por ES y EN
├── pages/                      # Rutas delgadas: solo eligen vista e idioma
├── components/
│   ├── ui/                     # Átomos: Button, Tag, TextLink, ThemedImage, PlaceholderArt…
│   └── shared/                 # Header, menú móvil, selectores, banda de contacto
├── layouts/BaseLayout.astro    # <head>, SEO, hreflang, tema sin parpadeo
├── i18n/                       # Diccionarios tipados, rutas traducidas, helpers
├── content/                    # Contenido editorial (Markdown/JSON) por idioma
├── content.config.ts           # Esquemas Zod de las colecciones
├── config/site.ts              # Correo, redes y CV
└── styles/                     # Tokens de Figma, estilos de texto, reset
```

Reglas que sigue el código:

- **Flujo de dependencias:** `pages → views → modules/*/components → modules/*/index (repositorio) → domain`. El dominio no importa nada de Astro ni de infraestructura.
- **Repositorios como contrato:** si mañana el blog viene de un CMS, se crea otra implementación de `PostRepository` y solo cambia `modules/blog/index.ts`.
- **Mappers:** las entradas de Content Collections se convierten en entidades de dominio (`toPost`, `toProject`) en un único lugar.
- **Rutas centralizadas:** ninguna vista concatena URLs; todo pasa por `routes` en `src/i18n/routes.ts`.
- **i18n tipado:** el diccionario inglés debe tener exactamente las llaves del español (lo valida TypeScript).
- **Tokens de diseño:** los nombres de color son los de las variables de Figma (`--fondo`, `--primario`, `--banda`…), con sus valores claro y oscuro.

## Contenido

- `src/content/blog/<idioma>/<clave>.md`, `src/content/projects/<idioma>/<clave>.md`: la `<clave>` es igual en ambos idiomas y conecta las traducciones; `urlSlug` es el slug público traducido.
- `src/content/profile/<idioma>.json`: titular, presentación, sobre mí, tecnologías y experiencia.
- Los textos entre `[corchetes]` son marcadores del diseño: reemplázalos por los tuyos. Revisa también `src/config/site.ts` y agrega tu CV en `public/cv.pdf`.

## Imágenes provisionales

El arte geométrico de portadas, retrato y capturas son los SVG exportados de Figma (`src/assets/art`, `src/assets/covers`), con variante clara y oscura, colocados con las coordenadas del diseño (`components/ui/placeholder-art`). Cuando tengas capturas reales, añade `cover` / `screenshots` en el proyecto y se usan automáticamente en lugar del arte.

## Funcionalidad

- Tema claro/oscuro sin parpadeo (script en línea antes del primer pintado), respeta la preferencia del sistema y recuerda la elección.
- Rutas en español (`/`) e inglés (`/en`), con selector de idioma que enlaza la traducción exacta de cada página.
- Blog con búsqueda (sin acentos, por palabras) y filtros por tema; índice de contenidos con el apartado activo resaltado.
- RSS por idioma (`/rss.xml`, `/en/rss.xml`), canonical, hreflang y Open Graph.
- Menú móvil accesible (Escape, foco, bloqueo de scroll), enlace para saltar al contenido, foco visible.
