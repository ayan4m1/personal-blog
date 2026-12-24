import { graphql } from 'gatsby';
import type { PageProps } from 'gatsby';

import NotFoundPage from 'pages/404';
import ArticleContainer from 'components/articleContainer';
import type { ArticleFrontmatter } from 'types';

interface MarkdownArticleData {
  markdownRemark: {
    html: string;
    frontmatter: Omit<ArticleFrontmatter, 'path'>;
  } | null;
}

export default function MarkdownArticle({
  data
}: PageProps<MarkdownArticleData>) {
  if (!data || !data.markdownRemark) {
    return <NotFoundPage />;
  }

  const {
    markdownRemark: { html, frontmatter }
  } = data;

  return (
    <ArticleContainer {...frontmatter}>
      <span dangerouslySetInnerHTML={{ __html: html }} />
    </ArticleContainer>
  );
}

export const pageQuery = graphql`
  query ($path: String!) {
    markdownRemark(frontmatter: { path: { eq: $path } }) {
      html
      frontmatter {
        title
        description
        date
      }
    }
  }
`;
