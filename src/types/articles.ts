export interface ArticleCategory {
  name: string;
  title: string;
  description: string;
}

export interface ArticleFrontmatter {
  path: string;
  title: string;
  date: string;
  description?: string | null;
  editDate?: string | null;
}

export interface Snippet {
  path: string;
  code: { content: string };
}

export interface SnippetDirectory {
  path: string;
  files: Snippet[];
  children: SnippetDirectory[];
}
