import { useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import useLocalStorageState from 'use-local-storage-state';

import { queryMatches } from 'hooks/useMediaQuery';
import { ThemeContext } from 'hooks/useThemeContext';

const mediaQuery = '(prefers-color-scheme: dark)';

interface ThemeProviderProps {
  children: ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [darkMode, setDarkMode] = useLocalStorageState('darkMode', {
    // only the first default is kept, so this must be the real value and not the
    // placeholder that useMediaQuery returns during hydration
    defaultValue: queryMatches(mediaQuery),
    defaultServerValue: false
  });
  const toggleDarkMode = useCallback(
    () => setDarkMode((val) => !val),
    [setDarkMode]
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
      document.body.classList.add('light-mode');
    }
  }, [darkMode]);

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleDarkMode
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
