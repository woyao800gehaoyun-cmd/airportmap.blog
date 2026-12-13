import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllArticles } from '@utils/articles';
import { SITE } from '@utils/site';

export async function GET(context: APIContext) {
  const articles = await getAllArticles();
  const sorted = [...articles].sort((a, b) =>
    b.data.updatedAt.localeCompare(a.data.updatedAt)
  );

  return rss({
    title: `${SITE.name}｜2026机场推荐与客户端技术博客`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: sorted.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: new Date(article.data.updatedAt),
      link: article.data.permalink,
    })),
    customData: '<language>zh-cn</language>',
  });
}
