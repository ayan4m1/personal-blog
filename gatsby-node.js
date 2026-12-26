const { resolve } = require('path');

const createTriviaPages = async ({ actions, graphql, reporter }) => {
  const component = resolve('src/components/trivia/game.tsx');
  const { createPage } = actions;
  const result = await graphql(`
    {
      shows: allShowsJson {
        nodes {
          showNumber
        }
      }
    }
  `);

  if (result.errors) {
    reporter.panicOnBuild('Error while running GraphQL trivia query.');
    return;
  }

  let counter = 0;

  for (const { showNumber } of result.data.shows.nodes) {
    counter++;
    createPage({
      context: {
        showNumber
      },
      component,
      path: `/games/trivia/${showNumber}`
    });
  }

  reporter.info(`Created ${counter} trivia pages!`);
};

const createArticlePages = async ({ actions, graphql, reporter }) => {
  const component = resolve('src/components/markdownArticle.tsx');
  const mdxComponent = resolve('src/components/mdxArticleTemplate.js');
  const { createPage } = actions;
  const result = await graphql(`
    {
      markdown: allMarkdownRemark {
        nodes {
          fileAbsolutePath
          frontmatter {
            path
          }
        }
      }
      mdx: allMdx {
        nodes {
          internal {
            contentFilePath
          }
          frontmatter {
            path
          }
        }
      }
    }
  `);

  if (result.errors) {
    reporter.panicOnBuild('Error while running GraphQL markdown query.');
    return;
  }

  let counter = 0;

  result.data.markdown.nodes.forEach((node) => {
    const {
      fileAbsolutePath,
      frontmatter: { path }
    } = node;

    if (!path) {
      reporter.warn(
        `Did not find a path in the frontmatter of ${fileAbsolutePath}`
      );
      return;
    }

    counter++;
    createPage({
      component,
      path
    });
  });
  result.data.mdx.nodes.forEach((node) => {
    const {
      frontmatter: { path },
      internal: { contentFilePath }
    } = node;

    if (!path) {
      reporter.warn(
        `Did not find a path in the frontmatter of ${contentFilePath}`
      );
      return;
    }

    counter++;
    createPage({
      component: `${mdxComponent}?__contentFilePath=${contentFilePath}`,
      path,
      context: {
        pathGlob: `${path.substring(1)}**/*`
      }
    });
  });

  reporter.info(`Created ${counter} markdown/MDX pages!`);
};
const createArticleListings = async ({ actions, graphql, reporter }) => {
  const component = resolve('src/components/articleCategory.tsx');
  const { createPage } = actions;
  const result = await graphql(`
    {
      articleCategories: allArticleCategoriesJson {
        nodes {
          name
        }
      }
    }
  `);

  if (result.errors) {
    reporter.panicOnBuild('Error while running GraphQL markdown query.');
    return;
  }

  let counter = 0;

  result.data.articleCategories.nodes.forEach((node) => {
    const { name } = node;

    counter++;
    createPage({
      context: {
        pathPrefix: `/${name}/*`,
        categoryName: name
      },
      component,
      path: `/${name}`
    });
  });

  reporter.info(`Created ${counter} article index pages!`);
};

exports.onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      alias: {
        'es5-ext': resolve(__dirname, 'node_modules/es5-ext')
      }
    }
  });
};

// thumbnailUrl is optional, so declare it explicitly rather than relying on
// inference. Paths are relative to the article, as with inline images.
exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type Mdx implements Node {
      frontmatter: MdxFrontmatter
    }

    type MdxFrontmatter {
      thumbnailUrl: File @fileByRelativePath
    }

    type MarkdownRemark implements Node {
      frontmatter: MarkdownRemarkFrontmatter
    }

    type MarkdownRemarkFrontmatter {
      thumbnailUrl: File @fileByRelativePath
    }
  `);
};

exports.createPages = async (options) => {
  await createArticleListings(options);
  await createArticlePages(options);
  await createTriviaPages(options);
};
