export interface GeneratedMdxPost {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  updatedDate: string;
  tags: string[];
  image?: string;
  keywords?: string;
}

export function loadMdxPosts(blogDir?: string): GeneratedMdxPost[];
export function buildSitemapXml(posts: GeneratedMdxPost[]): string;
export function buildRssXml(posts: GeneratedMdxPost[]): string;
export function buildReactSnapRoutes(posts: GeneratedMdxPost[]): string[];
export function generateSeoAssets(reactRoot?: string): {
  postCount: number;
  sitemapUrlCount: number;
  snapRouteCount: number;
};
