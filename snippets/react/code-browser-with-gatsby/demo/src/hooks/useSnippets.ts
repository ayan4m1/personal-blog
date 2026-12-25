import { createContext, useContext } from 'react';

export interface Snippet {
  path: string;
  code: { content: string };
}

export interface SnippetDirectory {
  path: string;
  files: Snippet[];
  children: SnippetDirectory[];
}

export interface SnippetContextValue {
  snippets: Snippet[];
}

export const SnippetContext = createContext<SnippetContextValue>({
  snippets: []
});

export default function useSnippets() {
  return useContext(SnippetContext);
}
