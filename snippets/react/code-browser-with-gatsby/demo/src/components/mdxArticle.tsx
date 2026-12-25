import type { PageProps } from 'gatsby';
import { MDXProvider } from '@mdx-js/react';

import ArticleContainer from './articleContainer';
import CodeBrowser from './codeBrowser';
import SnippetProvider from './snippetProvider';
import type { Snippet } from '../hooks/useSnippets';

interface MdxArticleData {
  mdx: {
    frontmatter: {
      path: string;
      title: string;
      description?: string | null;
      date?: string | null;
    };
  };
  allFile: { nodes: Snippet[] };
}

export default function MdxArticle({
  data,
  children
}: PageProps<MdxArticleData>) {
  const {
    mdx: { frontmatter },
    allFile: { nodes: snippets }
  } = data;

  return (
    <ArticleContainer {...frontmatter}>
      <MDXProvider components={{ CodeBrowser }}>
        <SnippetProvider
          snippets={snippets.map((snippet) => ({
            ...snippet,
            path: snippet.path.replace(`${frontmatter.path.substring(1)}/`, '')
          }))}
        >
          {children}
        </SnippetProvider>
      </MDXProvider>
    </ArticleContainer>
  );
}
