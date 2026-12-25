import type { ReactNode } from 'react';

import { SnippetContext } from '../hooks/useSnippets';
import type { SnippetContextValue } from '../hooks/useSnippets';

interface SnippetProviderProps extends SnippetContextValue {
  children: ReactNode;
}

export default function SnippetProvider({
  snippets,
  children
}: SnippetProviderProps) {
  return (
    <SnippetContext.Provider value={{ snippets }}>
      {children}
    </SnippetContext.Provider>
  );
}
