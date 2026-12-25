---
title: Modo oscuro sin parpadeo al cargar
urlSlug: modo-oscuro-sin-parpadeo
description: Un script mínimo que decide el tema antes del primer pintado.
summary: Un script mínimo que decide el tema antes del primer pintado, respeta la preferencia del sistema y recuerda la elección.
pubDate: 2026-12-10
tag: astro
readingMinutes: 6
featured: true
cover:
  light: ../../../assets/covers/dark-mode-featured-light.svg
  dark: ../../../assets/covers/dark-mode-featured-dark.svg
hero:
  light: ../../../assets/covers/dark-mode-hero-light.svg
  dark: ../../../assets/covers/dark-mode-hero-dark.svg
takeaway: 'El tema no es un detalle visual: es estado que debe existir antes que la interfaz.'
---

Al recargar en modo oscuro, la página se veía blanca un instante. Esta es la forma más simple que encontré de evitarlo.

## El problema

El tema se aplicaba desde un componente que se carga después del HTML. El navegador ya había pintado con los colores claros cuando llegaba el cambio.

## La solución

Un script en línea dentro del head se ejecuta antes del primer pintado. En Astro, is:inline evita que se empaquete y se difiera.

```html
<script is:inline>
  const saved = localStorage.getItem('theme');
  const dark = matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches;
  document.documentElement.dataset.theme =
    saved ?? (dark ? 'dark' : 'light');
</script>
```

## Respetar al usuario

Si nadie ha elegido un tema, se usa la preferencia del sistema. Cuando la persona elige, esa decisión se guarda y tiene prioridad.
