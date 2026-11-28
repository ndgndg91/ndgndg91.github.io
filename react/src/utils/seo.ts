const SITE_URL = 'https://developer-playground.com';
const SITE_NAME = "Developer Playground | Giri's Place";
const AUTHOR_NAME = 'Giri (Dong-gil Nam)';

export interface ArticleSEOData {
  publishedTime: string;
  modifiedTime?: string;
  tags?: string[];
  section?: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  article?: ArticleSEOData;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export function buildStructuredData(params: {
  title: string;
  description: string;
  url: string;
  ogType: 'website' | 'article';
  ogImage: string;
  keywords?: string;
  article?: ArticleSEOData;
}): Record<string, unknown> {
  const { title, description, url, ogType, ogImage, keywords, article } = params;
  const absoluteImage = toAbsoluteUrl(ogImage);

  if (ogType === 'article' && article) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: title,
      description,
      url,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
      image: [absoluteImage],
      datePublished: article.publishedTime,
      dateModified: article.modifiedTime || article.publishedTime,
      ...(keywords ? { keywords } : {}),
      ...(article.section ? { articleSection: article.section } : {}),
      author: {
        '@type': 'Person',
        name: AUTHOR_NAME,
        url: `${SITE_URL}/about`,
      },
      publisher: {
        '@type': 'Person',
        name: AUTHOR_NAME,
        url: SITE_URL,
      },
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
      },
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export { SITE_URL, SITE_NAME, AUTHOR_NAME };
