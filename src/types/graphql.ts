export interface NodeList<T> {
  nodes: T[];
}

export interface SiteMetadata {
  title: string;
  description: string;
  author: string;
}

export interface SiteData<
  Fields extends keyof SiteMetadata = keyof SiteMetadata
> {
  site: { siteMetadata: Pick<SiteMetadata, Fields> };
}
