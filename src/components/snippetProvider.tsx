import type { ReactNode } from 'react';

import { SnippetContext } from 'hooks/useSnippetsContext';
import type { SnippetContextValue } from 'types';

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
