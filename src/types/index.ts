import type { LengthUnits } from 'convert-units/definitions/length';
import type { getSudoku } from 'sudoku-gen';

import type { tileTypes } from 'utils/mahjong';

// GraphQL
export interface NodeList<T> {
  nodes: T[];
}

export interface SiteMetadata {
  title: string;
  description: string;
  author: string;
}

export interface SiteData<
  Fields extends keyof SiteMetadata = keyof SiteMetadata
> {
  site: { siteMetadata: Pick<SiteMetadata, Fields> };
}

// Articles
export interface ArticleCategory {
  name: string;
  title: string;
  description: string;
}

export interface ArticleFrontmatter {
  path: string;
  title: string;
  date: string;
  description?: string | null;
  editDate?: string | null;
}

export interface Snippet {
  path: string;
  code: { content: string };
}

export interface SnippetDirectory {
  path: string;
  files: Snippet[];
  children: SnippetDirectory[];
}

// Contexts
export interface SnippetContextValue {
  snippets: Snippet[];
}

export interface ThemeContextValue {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

// Coloree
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

// Mahjong
export type TileType = (typeof tileTypes)[keyof typeof tileTypes];

export interface Tile {
  index: string;
  type: TileType;
  value: number;
}

export interface TilePosition {
  layer: number;
  x: number;
  y: number;
}

export type PlacedTile = Tile & TilePosition;

export type TileMatch = [PlacedTile, PlacedTile];

/** Either the tile count of each row in a layer, or a single placed tile. */
export type MahjongLayoutRow = number[] | TilePosition;

export interface TileImage {
  relativePath: string;
  publicURL: string;
}

// Sudoku
export type SudokuMode = 'timed' | 'free';

export type SudokuPuzzle = ReturnType<typeof getSudoku>;

export type SudokuDifficulty = SudokuPuzzle['difficulty'];

/** The puzzle as generated, where null is a blank cell. */
export type SudokuCells = (number | null)[][];

/** The player's entries, where -1 is an empty cell. */
export type SudokuValues = number[][];

export interface SavedSudoku {
  puzzle: SudokuPuzzle;
  values: SudokuValues;
  elapsedTime: number;
}

// Trivia
export interface TriviaQuestion {
  round: string;
  category: string;
  question: string;
  answer: string;
  /** Dollar value, or -1 once the question has been answered. */
  value: number;
}

export interface TriviaCategory {
  name: string;
  questions: TriviaQuestion[];
}

export interface TriviaShow {
  showNumber: string;
  /** Values are unparsed here, e.g. "$1,000". */
  questions: (Omit<TriviaQuestion, 'value'> & { value: string })[];
}

// BOM sheet maker
export interface BomFormValues {
  columns: number;
  height: number;
  bomText: string;
}

export interface BomGroup {
  id: string;
  parts: string[];
  values: string[];
}

// Scale converter
export interface ScaleFormValues {
  conversion: string;
}

export interface ScaleEntry {
  id: string;
  unit: LengthUnits;
  targetUnit: LengthUnits;
  value: number;
}

export interface ScaleResult extends ScaleEntry {
  result: number;
}
