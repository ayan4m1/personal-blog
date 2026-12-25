// eslint-disable-next-line
import React from 'react';
import { graphql } from 'gatsby';

import MdxArticle from './mdxArticle';

// This file must stay plain JavaScript. gatsby-plugin-mdx injects the article
// body by parsing this template without TypeScript support, and when that fails
// the build still succeeds but every MDX article renders empty.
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
