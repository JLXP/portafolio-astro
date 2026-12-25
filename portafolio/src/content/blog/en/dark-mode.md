---
title: Dark mode without the loading flash
urlSlug: dark-mode-without-the-loading-flash
description: A tiny script that picks the theme before first paint.
summary: A tiny script that picks the theme before first paint, respects the system preference and remembers the choice.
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
takeaway: 'Theme isn’t a visual detail: it’s state that must exist before the interface does.'
---

When reloading in dark mode, the page flashed white for a moment. This is the simplest way I found to avoid it.

## The problem

The theme was applied from a component that loads after the HTML. The browser had already painted the light colors when the change arrived.

## The solution

An inline script in the head runs before first paint. In Astro, is:inline keeps it from being bundled and deferred.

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

## Respecting the user

If nobody has picked a theme, the system preference applies. Once the person chooses, that decision is saved and takes priority.
