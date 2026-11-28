import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  SITE_URL,
  SITE_NAME,
  toAbsoluteUrl,
  buildStructuredData,
  type SEOData,
} from '../utils/seo';

export type { ArticleSEOData, SEOData } from '../utils/seo';

const SEOHead: React.FC<SEOData> = ({
  title,
  description,
  keywords,
  canonical,
  ogType = 'website',
  ogImage = '/favicon.ico',
  article,
}) => {
  const location = useLocation();
  const currentUrl = `${SITE_URL}${location.pathname}`;
  const resolvedUrl = canonical || currentUrl;
  const resolvedImage = toAbsoluteUrl(ogImage);

  useEffect(() => {
    document.title = title;

    const existingMeta = document.querySelectorAll('meta[data-seo]');
    existingMeta.forEach((meta) => meta.remove());

    const metaTags: Array<{ name?: string; property?: string; content: string }> = [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords || '' },
      { property: 'og:type', content: ogType },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: resolvedUrl },
      { property: 'og:image', content: resolvedImage },
      { property: 'og:site_name', content: SITE_NAME },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: resolvedImage },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'ndgndg91' },
    ];

    if (ogType === 'article' && article) {
      metaTags.push({ property: 'article:published_time', content: article.publishedTime });
      if (article.modifiedTime) {
        metaTags.push({ property: 'article:modified_time', content: article.modifiedTime });
      }
      if (article.section) {
        metaTags.push({ property: 'article:section', content: article.section });
      }
      for (const tag of article.tags || []) {
        metaTags.push({ property: 'article:tag', content: tag });
      }
    }

    metaTags
      .filter((tag) => tag.content)
      .forEach(({ name, property, content }) => {
        const meta = document.createElement('meta');
        if (name) meta.setAttribute('name', name);
        if (property) meta.setAttribute('property', property);
        meta.setAttribute('content', content);
        meta.setAttribute('data-seo', 'true');
        document.head.appendChild(meta);
      });

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = resolvedUrl;

    const existingJsonLd = document.querySelector('script[type="application/ld+json"][data-seo]');
    if (existingJsonLd) {
      existingJsonLd.remove();
    }

    const jsonLd = buildStructuredData({
      title,
      description,
      url: resolvedUrl,
      ogType,
      ogImage: resolvedImage,
      keywords,
      article,
    });

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo', 'true');
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }, [title, description, keywords, resolvedUrl, ogType, resolvedImage, article]);

  return null;
};

export default SEOHead;
