import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REACT_ROOT = path.resolve(__dirname, '..');

export const SITE_URL = 'https://developer-playground.com';

export const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0', includeInSnap: true },
  { path: '/about', changefreq: 'monthly', priority: '0.6', includeInSnap: true },
  { path: '/policy/privacy', changefreq: 'yearly', priority: '0.3', includeInSnap: true },
  { path: '/policy/terms', changefreq: 'yearly', priority: '0.3', includeInSnap: true },
  { path: '/blog/software-engineer/list', changefreq: 'weekly', priority: '0.9', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/encode-decode/base64', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/encode-decode/url', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/json-parser', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/xml-parser', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/uuid-generator', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/random-hex', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/string-diff-checker', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/byte-counter', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/html-escape-unescape', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/string/regex-cheatsheet', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/time/timestamp', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/image/format-converter', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/token/jwt', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/hash/sha1', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/hash/sha2', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/hash/sha3', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/encrypt-decrypt/aes', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/encrypt-decrypt/rsa', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/fun/roulette', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/fun/color-palette', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/fun/qr-generator', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
  { path: '/tools/network/ip-address', changefreq: 'monthly', priority: '0.8', includeInSnap: true, trailingSlashInSitemap: true },
];

export function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function collectMdxFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMdxFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
      files.push(full);
    }
  }
  return files.sort();
}

export function loadMdxPosts(blogDir = path.join(REACT_ROOT, 'src/content/blog')) {
  const files = collectMdxFiles(blogDir);
  const posts = [];
  const seenIds = new Set();

  for (const filePath of files) {
    const raw = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(raw);

    if (!data?.id || !data?.title || !data?.description || !data?.category || !data?.date) {
      throw new Error(`Missing required frontmatter fields in ${filePath}`);
    }
    if (seenIds.has(data.id)) {
      throw new Error(`Duplicate post id "${data.id}" found in ${filePath}`);
    }
    seenIds.add(data.id);

    posts.push({
      id: String(data.id),
      title: String(data.title),
      description: String(data.description),
      category: String(data.category),
      date: String(data.date),
      updatedDate: data.updatedDate ? String(data.updatedDate) : String(data.date),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      image: data.image ? String(data.image).replace(/^\/+/, '') : undefined,
      keywords: data.keywords ? String(data.keywords) : undefined,
    });
  }

  return posts.sort((a, b) => {
    const timeDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (timeDiff !== 0) return timeDiff;
    return a.id.localeCompare(b.id);
  });
}

function getLatestDate(posts) {
  if (posts.length === 0) return '2026-01-01';
  return posts
    .map((p) => p.updatedDate || p.date)
    .sort()
    .at(-1);
}

export function buildSitemapXml(posts) {
  const latestDate = getLatestDate(posts);
  const urlEntries = [];

  for (const route of STATIC_ROUTES) {
    const loc =
      route.path === '/'
        ? `${SITE_URL}/`
        : route.trailingSlashInSitemap
          ? `${SITE_URL}${route.path}/`
          : `${SITE_URL}${route.path}`;
    const lastmod = route.path === '/' || route.path.startsWith('/blog/') ? latestDate : '2026-05-16';
    urlEntries.push(
      [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ].join('\n')
    );
  }

  for (const post of posts) {
    const loc = `${SITE_URL}/blog/${post.category}/list/${post.id}/`;
    const lastmod = post.updatedDate || post.date;
    urlEntries.push(
      [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        '    <priority>0.8</priority>',
        '  </url>',
      ].join('\n')
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRssXml(posts) {
  const latestDate = getLatestDate(posts);
  const lastBuildDate = new Date(`${latestDate}T00:00:00Z`).toUTCString();

  const itemsXml = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.category}/list/${post.id}/`;
      const pubDate = new Date(`${post.date}T10:00:00Z`).toUTCString();
      const categories = post.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');

      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid>${escapeXml(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(post.description)}</description>`,
        categories,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    '  <channel>',
    "    <title>Developer Playground - Giri's Place</title>",
    `    <link>${SITE_URL}/</link>`,
    '    <description>Developer tools and technical blog for software engineers with articles on Kafka, JVM, MongoDB and more.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>`,
    '    <image>',
    `      <url>${SITE_URL}/images/developer-playground-logo.webp</url>`,
    '      <title>Developer Playground</title>',
    `      <link>${SITE_URL}/</link>`,
    '    </image>',
    '    <category>Software Development</category>',
    '    <category>Programming</category>',
    '    <category>Web Development</category>',
    '    <category>Developer Tools</category>',
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

export function buildReactSnapRoutes(posts) {
  const staticPaths = STATIC_ROUTES.filter((r) => r.includeInSnap).map((r) => r.path);
  const postPaths = posts.map((post) => `/blog/${post.category}/list/${post.id}`);
  return [...staticPaths, ...postPaths];
}

export function generateSeoAssets(reactRoot = REACT_ROOT) {
  const posts = loadMdxPosts(path.join(reactRoot, 'src/content/blog'));
  const sitemapPath = path.join(reactRoot, 'public/sitemap.xml');
  const rssPath = path.join(reactRoot, 'public/rss.xml');
  const packageJsonPath = path.join(reactRoot, 'package.json');

  const sitemapXml = buildSitemapXml(posts);
  const rssXml = buildRssXml(posts);

  fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
  fs.writeFileSync(rssPath, rssXml, 'utf8');

  const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  const snapInclude = buildReactSnapRoutes(posts);
  if (pkg.reactSnap) {
    pkg.reactSnap.include = snapInclude;
    fs.writeFileSync(packageJsonPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
  }

  return {
    postCount: posts.length,
    sitemapUrlCount: STATIC_ROUTES.length + posts.length,
    snapRouteCount: snapInclude.length,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const summary = generateSeoAssets();
  console.log(
    `Generated SEO assets for ${summary.postCount} MDX posts (${summary.sitemapUrlCount} sitemap URLs, ${summary.snapRouteCount} react-snap routes).`
  );
}
