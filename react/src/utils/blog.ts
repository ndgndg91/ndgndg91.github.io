import type { ComponentType } from 'react';
import type { BlogPost, BlogPostFrontmatter, BlogPostMetadata, BlogCategory, MdxComponentProps } from '../types/blog';

interface MdxModule {
  default: ComponentType<MdxComponentProps>;
  frontmatter: BlogPostFrontmatter;
}

const mdxModules = import.meta.glob<MdxModule>('../content/blog/**/*.mdx', {
  eager: true,
});

const allPosts: BlogPost[] = Object.values(mdxModules)
  .filter((mod) => mod?.frontmatter && typeof mod.default === 'function')
  .map((mod) => ({
    ...mod.frontmatter,
    image: mod.frontmatter.image ? mod.frontmatter.image.replace(/^\/+/, '') : undefined,
    Component: mod.default,
  }));

function toMetadata(post: BlogPost): BlogPostMetadata {
  const { Component: _component, ...metadata } = post;
  void _component;
  return metadata;
}

export const getBlogPosts = (category?: BlogCategory): BlogPostMetadata[] => {
  return allPosts
    .filter((post) => !category || post.category === category)
    .map(toMetadata)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getBlogPost = (id: string, category: BlogCategory): BlogPost | undefined => {
  return allPosts.find((post) => post.id === id && post.category === category);
};

export const searchBlogPosts = (query: string): BlogPostMetadata[] => {
  const searchTerm = query.toLowerCase();
  return allPosts
    .filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.description.toLowerCase().includes(searchTerm) ||
        post.tags?.some((tag) => tag.toLowerCase().includes(searchTerm))
    )
    .map(toMetadata)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
