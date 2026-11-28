import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { getBlogPosts, getBlogPost } from '../utils/blog';
import BlogPost from '../components/BlogPost';
import BlogPage from '../pages/BlogPage';
import { buildStructuredData } from '../utils/seo';
import {
  loadMdxPosts,
  buildSitemapXml,
  buildRssXml,
  buildReactSnapRoutes,
} from '../../scripts/generate-seo-assets.mjs';

describe('MDX blog migration and SEO asset generation', () => {
  it('loads all 49 MDX blog posts sorted newest first with normalized image paths', () => {
    const posts = getBlogPosts('software-engineer');
    expect(posts).toHaveLength(49);

    const ids = new Set(posts.map((p) => p.id));
    expect(ids.size).toBe(49);
    expect(ids.has('from-wal-to-kafka-the-log')).toBe(true);
    expect(ids.has('sto-vs-rwa-concept-and-landscape')).toBe(true);

    for (const post of posts) {
      expect(post.title.length).toBeGreaterThan(0);
      expect(post.description.length).toBeGreaterThan(0);
      if (post.image) {
        expect(post.image.startsWith('/')).toBe(false);
      }
    }

    for (let i = 1; i < posts.length; i++) {
      expect(new Date(posts[i - 1].date).getTime()).toBeGreaterThanOrEqual(
        new Date(posts[i].date).getTime()
      );
    }
  });

  it('renders every migrated MDX post cleanly without broken JSX, React warnings, or literal HTML leak', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const posts = getBlogPosts('software-engineer');
    for (const meta of posts) {
      const fullPost = getBlogPost(meta.id, meta.category);
      expect(fullPost).toBeDefined();

      const { container, unmount } = render(
        <MemoryRouter>
          <BlogPost post={fullPost!} />
        </MemoryRouter>
      );

      expect(container.querySelector('article')).not.toBeNull();
      const text = container.textContent || '';
      expect(text).not.toContain('className=');
      expect(text).not.toContain('<section');
      unmount();
    }

    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('builds BlogPosting JSON-LD for article pages and WebPage for non-article pages', () => {
    const articleSchema = buildStructuredData({
      title: 'Test Title',
      description: 'Test Desc',
      url: 'https://developer-playground.com/blog/software-engineer/list/from-wal-to-kafka-the-log/',
      ogType: 'article',
      ogImage: '/images/wal-to-kafka-the-log.webp',
      keywords: 'Kafka, WAL',
      article: {
        publishedTime: '2026-09-14',
        modifiedTime: '2026-09-14',
        section: 'software-engineer',
      },
    });

    expect(articleSchema['@type']).toBe('BlogPosting');
    expect(articleSchema.headline).toBe('Test Title');
    expect(articleSchema.datePublished).toBe('2026-09-14');
    expect(articleSchema.image).toEqual([
      'https://developer-playground.com/images/wal-to-kafka-the-log.webp',
    ]);

    const webPageSchema = buildStructuredData({
      title: 'Home',
      description: 'Tools',
      url: 'https://developer-playground.com/',
      ogType: 'website',
      ogImage: '/favicon.ico',
    });
    expect(webPageSchema['@type']).toBe('WebPage');
  });

  it('BlogPage injects BlogPosting JSON-LD and post og:image into document.head', () => {
    render(
      <MemoryRouter initialEntries={['/blog/software-engineer/list/from-wal-to-kafka-the-log']}>
        <Routes>
          <Route path="/blog/:category/list/:slug" element={<BlogPage />} />
        </Routes>
      </MemoryRouter>
    );

    const jsonLdEl = document.head.querySelector('script[type="application/ld+json"][data-seo]');
    expect(jsonLdEl).not.toBeNull();
    const parsed = JSON.parse(jsonLdEl!.textContent || '{}');
    expect(parsed['@type']).toBe('BlogPosting');
    expect(parsed.datePublished).toBe('2026-09-14');

    const ogImage = document.head.querySelector('meta[property="og:image"][data-seo]');
    expect(ogImage?.getAttribute('content')).toBe(
      'https://developer-playground.com/images/wal-to-kafka-the-log.webp'
    );
  });

  it('keeps generated sitemap.xml, rss.xml, and package.json reactSnap routes in sync with MDX posts', () => {
    const reactRoot = path.resolve(process.cwd());
    const posts = loadMdxPosts(path.join(reactRoot, 'src/content/blog'));
    expect(posts).toHaveLength(49);

    const expectedSitemap = buildSitemapXml(posts);
    const expectedRss = buildRssXml(posts);
    const expectedSnapRoutes = buildReactSnapRoutes(posts);

    const actualSitemap = fs.readFileSync(path.join(reactRoot, 'public/sitemap.xml'), 'utf8');
    const actualRss = fs.readFileSync(path.join(reactRoot, 'public/rss.xml'), 'utf8');
    const actualPkg = JSON.parse(fs.readFileSync(path.join(reactRoot, 'package.json'), 'utf8'));

    expect(actualSitemap).toBe(expectedSitemap);
    expect(actualRss).toBe(expectedRss);
    expect(actualPkg.reactSnap.include).toEqual(expectedSnapRoutes);
    expect(expectedSnapRoutes).toContain('/blog/software-engineer/list/sto-vs-rwa-concept-and-landscape');
    expect(expectedSnapRoutes).toContain('/blog/software-engineer/list/from-wal-to-kafka-the-log');
    expect(expectedSnapRoutes).not.toContain('/tools/fun/car-dashboard');
  });
});
