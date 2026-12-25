import type { ImageMetadata } from 'astro';
import type { ThemedImage } from '@/modules/shared/domain/themed-image';

/**
 * Arte provisional del diseño (formas geométricas) que ocupa el lugar de
 * fotos y capturas reales. Cada forma es un SVG exportado de Figma, con su
 * variante para tema claro y oscuro, colocada con las coordenadas del frame.
 */

const files = import.meta.glob<ImageMetadata>('/src/assets/art/**/*.svg', {
  eager: true,
  import: 'default',
});

const art = (name: string): ThemedImage => {
  const light = files[`/src/assets/art/${name}-light.svg`];
  const dark = files[`/src/assets/art/${name}-dark.svg`];
  if (!light || !dark) throw new Error(`Falta el arte "${name}" (claro u oscuro).`);
  return { light, dark };
};

export interface ArtTile {
  x: number;
  y: number;
  width: number;
  height: number;
  image: ThemedImage;
}

export interface ArtComposition {
  width: number;
  height: number;
  tiles: ArtTile[];
}

/** Cuadrícula de formas cuadradas de lado `size`: `[columna, fila, forma]`. */
const grid = (size: number, cells: [number, number, string][]): ArtTile[] =>
  cells.map(([col, row, name]) => ({
    x: col * size,
    y: row * size,
    width: size,
    height: size,
    image: art(name),
  }));

export const COMPOSITIONS = {
  portrait: {
    width: 400,
    height: 500,
    tiles: [
      { x: 0, y: 0, width: 400, height: 500, image: art('portrait/shape-a') },
      { x: 0, y: 0, width: 400, height: 500, image: art('portrait/shape-b') },
      { x: 120, y: 135, width: 160, height: 160, image: art('portrait/head') },
      { x: 32, y: 313, width: 336, height: 336, image: art('portrait/body') },
    ],
  },
  'project-1': {
    width: 720,
    height: 440,
    tiles: grid(220, [
      [1, 0, 'home/t220-a'],
      [1, 1, 'home/t220-b'],
      [2, 0, 'home/t220-c'],
      [2, 1, 'home/t220-d'],
      [3, 0, 'home/t220-e'],
    ]),
  },
  'project-2': {
    width: 584,
    height: 360,
    tiles: grid(180, [
      [0, 0, 'home/t180-a'],
      [0, 1, 'home/t180-b'],
      [1, 0, 'home/t180-c'],
      [2, 0, 'home/t180-d'],
      [2, 1, 'home/t180-e'],
      [3, 0, 'home/t180-f'],
      [3, 1, 'home/t180-g'],
    ]),
  },
  'project-3': {
    width: 584,
    height: 360,
    tiles: grid(180, [
      [0, 1, 'home/t180-h'],
      [1, 0, 'home/t180-f'],
      [1, 1, 'home/t180-c'],
      [2, 0, 'home/t180-a'],
      [2, 1, 'home/t180-g'],
      [3, 0, 'home/t180-i'],
      [3, 1, 'home/t180-j'],
    ]),
  },
  'project-cover': {
    width: 1200,
    height: 560,
    tiles: grid(280, [
      [0, 0, 'project/t280-a'],
      [0, 1, 'project/t280-b'],
      [1, 0, 'project/t280-c'],
      [1, 1, 'project/t280-d'],
      [2, 0, 'project/t280-b'],
      [2, 1, 'project/t280-e'],
      [3, 0, 'project/t280-b'],
      [3, 1, 'project/t280-f'],
      [4, 0, 'project/t280-g'],
      [4, 1, 'project/t280-h'],
    ]),
  },
  'capture-1': {
    width: 584,
    height: 380,
    tiles: grid(190, [
      [0, 0, 'project/t190-a'],
      [0, 1, 'project/t190-b'],
      [1, 1, 'project/t190-b'],
      [2, 0, 'project/t190-c'],
      [2, 1, 'project/t190-d'],
      [3, 0, 'project/t190-a'],
      [3, 1, 'project/t190-a'],
    ]),
  },
  'capture-2': {
    width: 584,
    height: 380,
    tiles: grid(190, [
      [0, 0, 'project/t190-e'],
      [0, 1, 'project/t190-f'],
      [1, 0, 'project/t190-g'],
      [1, 1, 'project/t190-b'],
      [2, 0, 'project/t190-a'],
      [2, 1, 'project/t190-h'],
      [3, 0, 'project/t190-i'],
    ]),
  },
} as const satisfies Record<string, ArtComposition>;

export type CompositionName = keyof typeof COMPOSITIONS;
