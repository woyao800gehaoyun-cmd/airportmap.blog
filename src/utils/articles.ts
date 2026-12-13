import { getCollection, type CollectionEntry } from 'astro:content';

export type ArticleEntry = CollectionEntry<'articles'>;

export async function getAllArticles(): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles');
  return entries.sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return b.data.updatedAt.localeCompare(a.data.updatedAt);
  });
}

export async function getArticleByPermalink(
  permalink: string
): Promise<ArticleEntry | undefined> {
  const normalized = permalink.endsWith('/') ? permalink : `${permalink}/`;
  const all = await getAllArticles();
  return all.find((item) => {
    const p = item.data.permalink.endsWith('/')
      ? item.data.permalink
      : `${item.data.permalink}/`;
    return p === normalized;
  });
}

export async function getArticlesByCategory(
  category: ArticleEntry['data']['category']
): Promise<ArticleEntry[]> {
  const all = await getAllArticles();
  return all.filter((item) => item.data.category === category);
}

export async function getPopularArticles(limit = 6): Promise<ArticleEntry[]> {
  const all = await getAllArticles();
  const popular = all.filter((item) => item.data.popular);
  return (popular.length >= limit ? popular : all).slice(0, limit);
}

export async function getLatestArticles(limit = 8): Promise<ArticleEntry[]> {
  const all = await getAllArticles();
  return [...all]
    .sort((a, b) => b.data.updatedAt.localeCompare(a.data.updatedAt))
    .slice(0, limit);
}

export async function getRelatedArticles(
  current: ArticleEntry,
  limit = 6
): Promise<ArticleEntry[]> {
  const all = await getAllArticles();
  const byPath = new Map<string, ArticleEntry>();
  for (const a of all) {
    const p = a.data.permalink.endsWith('/') ? a.data.permalink : `${a.data.permalink}/`;
    byPath.set(p, a);
  }

  const picked: ArticleEntry[] = [];
  const seen = new Set<string>([current.data.permalink]);

  for (const rel of current.data.relatedPaths) {
    const norm = rel.endsWith('/') ? rel : `${rel}/`;
    const found = byPath.get(norm);
    if (found && !seen.has(found.data.permalink)) {
      picked.push(found);
      seen.add(found.data.permalink);
    }
    if (picked.length >= limit) break;
  }

  if (picked.length < limit) {
    for (const candidate of all) {
      if (
        candidate.data.category === current.data.category &&
        !seen.has(candidate.data.permalink)
      ) {
        picked.push(candidate);
        seen.add(candidate.data.permalink);
      }
      if (picked.length >= limit) break;
    }
  }

  return picked;
}

export function estimateChineseChars(markdownBody: string): number {
  const cleaned = markdownBody
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*`|_\-\[\]()]/g, '')
    .replace(/\s+/g, '');
  return cleaned.length;
}
