import { createContext, useContext } from 'react';

import type { ThemeContextValue } from 'types';

export const ThemeContext = createContext<ThemeContextValue>({
  darkMode: false,
  toggleDarkMode: () => {}
});

export const useThemeContext = () => useContext(ThemeContext);
