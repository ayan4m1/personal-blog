export interface ColorSlice {
  color: string;
  /** Fraction of the final color, from 0 to 1. */
  pct: number;
}

export interface PaletteColor {
  color: string;
  eliminated?: boolean;
}

export type GuessType = 'unused' | 'wrongPlace' | 'correctPlace';

export interface GuessResult {
  finalColor: string;
  colorSimilarity: number;
  guess: { color: string; type: GuessType }[];
}
