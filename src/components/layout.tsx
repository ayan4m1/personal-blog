import { Snowfall } from 'react-snowfall';
import { graphql, useStaticQuery } from 'gatsby';
import type { ReactNode } from 'react';

import Header from 'components/header';
import usePrefersReducedMotion from 'hooks/usePrefersReducedMotion';
import ThemeProvider from './themeProvider';
import type { SiteData } from 'types';

interface LayoutProps {
  title: string;
  description?: string | null;
  children: ReactNode;
}

export default function Layout({
  title,
  description = '',
  children
}: LayoutProps) {
  const { site } = useStaticQuery<SiteData>(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          author
        }
      }
    }
  `);

  const metaDescription = description || site.siteMetadata.description;
  const disableMotion = usePrefersReducedMotion();
  const isChristmas =
    new Date().getMonth() === 11 && [24, 25, 26].includes(new Date().getDate());

  return (
    <ThemeProvider>
      <title>
        {title} | {site.siteMetadata.title}
      </title>
      <meta name="description" content={metaDescription} />
      <meta name="og:title" content={title} />
      <meta name="og:description" content={metaDescription} />
      <meta name="og:type" content="website" />
      {!disableMotion && isChristmas && <Snowfall />}
      <Header />
      <main className="mt-3 mb-2">{children}</main>
    </ThemeProvider>
  );
}
