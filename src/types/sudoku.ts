import type { getSudoku } from 'sudoku-gen';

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
