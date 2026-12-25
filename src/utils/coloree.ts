import { rgb } from 'd3-color';
import { diff, rgb_to_lab } from 'color-diff';
import { shuffle } from 'lodash-es';

import type { ColorSlice, PaletteColor } from 'types';

export const createRandomColor = () =>
  rgb(
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    Math.floor(Math.random() * 255),
    1
  ).formatHex();

export const createRandomPuzzle = (difficulty = 1): ColorSlice[] => {
  const colorCount = Math.ceil(Math.random() * difficulty) + 2;
  const colors: ColorSlice[] = [];
  const minPct = 0.1;
  let remainingPct = 1;

  while (colors.length < colorCount) {
    const newColor = createRandomColor();

    if (colors.some(({ color }) => getColorSimilarity(color, newColor) > 80)) {
      continue;
    }

    const newPct =
      colors.length + 1 === colorCount
        ? remainingPct
        : Math.max(
            minPct,
            parseFloat((remainingPct * (Math.random() / 2)).toFixed(2))
          );

    colors.push({ color: newColor, pct: newPct });

    remainingPct -= newPct;
  }

  return colors;
};

export const createColorPalette = (colors: ColorSlice[]): PaletteColor[] => {
  const palette: PaletteColor[] = [...colors];

  while (palette.length < 16) {
    const newColor = createRandomColor();

    if (palette.some(({ color }) => getColorSimilarity(color, newColor) > 80)) {
      continue;
    }

    palette.push({ color: newColor, eliminated: false });
  }

  return shuffle(palette);
};

const getLabColor = (hex: string) => {
  const color = rgb(hex);

  return rgb_to_lab({
    R: color.r,
    G: color.g,
    B: color.b
  });
};

export const getColorSimilarity = (a: string, b: string) =>
  100 - diff(getLabColor(a), getLabColor(b));

export const combineColors = (colors: ColorSlice[]) => {
  if (!colors.length) {
    return 'transparent';
  }

  const mixed: [number, number, number] = [0, 0, 0];
  let totalPct = 0;

  for (const { color, pct } of colors) {
    const { r, g, b } = rgb(color);

    mixed[0] += r * pct;
    mixed[1] += g * pct;
    mixed[2] += b * pct;
    totalPct += pct;
  }

  if (totalPct < 1) {
    mixed[0] *= 1 / totalPct;
    mixed[1] *= 1 / totalPct;
    mixed[2] *= 1 / totalPct;
  }

  return rgb(...mixed, 1).formatHex();
};

export const combineColorChoices = (
  colors: ColorSlice[],
  choices: string[]
): ColorSlice[] =>
  choices.map((color, index) => ({
    color,
    pct: colors[index].pct
  }));

export const getRemainingPct = (colors: ColorSlice[]) =>
  Math.round(
    Math.max(0, (1 - colors.reduce((prev, curr) => prev + curr.pct, 0)) * 100)
  );

/**
 * Removes colors which make up less than minPct of the total, then rescales the
 * remaining colors so that they still add up to 100%.
 */
export const dropMinorColors = (
  colors: ColorSlice[],
  minPct = 0.01
): ColorSlice[] => {
  const majorColors = colors.filter(({ pct }) => pct >= minPct);
  const totalPct = majorColors.reduce((prev, { pct }) => prev + pct, 0);

  return majorColors.map(({ color, pct }) => ({ color, pct: pct / totalPct }));
};

export const getSolveUrl = (colors: ColorSlice[]) =>
  `${window.location.href}?mode=solve#${btoa(JSON.stringify(colors))}`;
