import { createContext, useContext } from 'react';

import type { SnippetContextValue } from 'types';

export const SnippetContext = createContext<SnippetContextValue>({
  snippets: []
});

export default function useSnippetsContext() {
  return useContext(SnippetContext);
}
