import type { ComponentType } from 'react';

export type BlogCategory = 'software-engineer' | 'other';

export interface MdxComponentProps {
  components?: Record<string, ComponentType<Record<string, unknown>>>;
}

export interface BlogPostFrontmatter {
  id: string;
  title: string;
  description: string;
  category: BlogCategory;
  date: string;
  updatedDate?: string;
  tags?: string[];
  image?: string;
  keywords?: string;
}

export interface BlogPost extends BlogPostFrontmatter {
  Component: ComponentType<MdxComponentProps>;
}

export type BlogPostMetadata = Omit<BlogPost, 'Component'>;
