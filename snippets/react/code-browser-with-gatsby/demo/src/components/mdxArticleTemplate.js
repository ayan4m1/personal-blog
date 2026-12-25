import { graphql } from 'gatsby';

import MdxArticle from './mdxArticle';

// This file must stay plain JavaScript, as gatsby-plugin-mdx parses the page
// template without TypeScript support.
export default function MdxArticleTemplate(props) {
  return <MdxArticle {...props} />;
}

export const pageQuery = graphql`
  query ($path: String!, $pathGlob: String!) {
    mdx(frontmatter: { path: { eq: $path } }) {
      frontmatter {
        path
        title
        description
        date
      }
    }

    allFile(
      filter: {
        sourceInstanceName: { eq: "snippets" }
        relativeDirectory: { glob: $pathGlob }
      }
    ) {
      nodes {
        path: relativePath
        code: childSourceCode {
          ... on SourceCode {
            content
          }
        }
      }
    }
  }
`;
