import type { PageProps } from 'gatsby';
import { MDXProvider } from '@mdx-js/react';

import NotFoundPage from 'pages/404';
import ArticleContainer from './articleContainer';
import CodeBrowser from './codeBrowser';
import SnippetProvider from './snippetProvider';
import type { ArticleFrontmatter, NodeList, Snippet } from 'types';

interface MdxArticleData {
  mdx: { frontmatter: ArticleFrontmatter } | null;
  allFile: NodeList<Snippet>;
}

export default function MdxArticle({
  data,
  children
}: PageProps<MdxArticleData>) {
  if (!data || !data.mdx) {
    return <NotFoundPage />;
  }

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
            path: snippet.path.replace(`${frontmatter.path.substring(1)}`, '')
          }))}
        >
          {children}
        </SnippetProvider>
      </MDXProvider>
    </ArticleContainer>
  );
}
