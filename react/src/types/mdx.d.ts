declare module '*.mdx' {
  import type { ComponentType } from 'react';
  import type { BlogPostFrontmatter, MdxComponentProps } from './blog';

  export const frontmatter: BlogPostFrontmatter;
  const MDXContent: ComponentType<MdxComponentProps>;
  export default MDXContent;
}
