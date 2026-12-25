import type { Snippet } from './articles';

export interface SnippetContextValue {
  snippets: Snippet[];
}

export interface ThemeContextValue {
  darkMode: boolean;
  toggleDarkMode: () => void;
}
