export const SITE = {
  domain: 'airportmap.blog',
  url: 'https://airportmap.blog',
  name: '机场地图',
  homeTitle: '2026机场推荐｜机场地图',
  homeH1: '2026机场推荐',
  homeSubtitle: '机场品牌、线路类型与客户端指南',
  description:
    '机场地图（airportmap.blog）提供2026机场推荐、2026梯子推荐、动态机场品牌数据库、中转/BGP/专线线路解析、原生与住宅IP科普，以及Windows/macOS/Android/iOS/Linux客户端教程。',
  language: 'zh-CN',
  updatedAt: '2026-12-12',
  editorialTeam: '机场地图技术编辑组',
};

export function canonicalUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalized = clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
  return `${SITE.url}${normalized}`;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/icons/logo.svg`,
    description: SITE.description,
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: `${SITE.url}/`,
    inLanguage: 'zh-CN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function buildBreadcrumbJsonLd(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.href),
    })),
  };
}

export function buildArticleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
  isBlogPosting?: boolean;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.isBlogPosting ? 'BlogPosting' : 'Article',
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': opts.url,
    },
    author: {
      '@type': 'Organization',
      name: SITE.editorialTeam,
      url: `${SITE.url}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/icons/logo.svg`,
      },
    },
    datePublished: opts.publishedAt,
    dateModified: opts.updatedAt,
    inLanguage: 'zh-CN',
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildHowToJsonLd(
  name: string,
  description: string,
  steps: { name: string; text: string }[]
) {
  if (!steps || steps.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildItemListJsonLd(
  name: string,
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: canonicalUrl(item.url),
    })),
  };
}
