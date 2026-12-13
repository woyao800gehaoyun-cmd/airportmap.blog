import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const howToStepSchema = z.object({
  name: z.string(),
  text: z.string(),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    slug: z.string(),
    permalink: z.string(),
    category: z.enum([
      'recommend',
      'reviews',
      'lines',
      'ip-types',
      'protocols',
      'clients',
      'tutorials',
      'troubleshooting',
      'guides',
    ]),
    categoryLabel: z.string(),
    pageType: z.enum(['pillar', 'topic', 'tutorial', 'faq', 'guide', 'review']),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    directAnswer: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number().optional(),
    featured: z.boolean().default(false),
    popular: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    relatedPaths: z.array(z.string()).default([]),
    references: z.array(z.string()).default([]),
    faqs: z.array(faqItemSchema).default([]),
    howToSteps: z.array(howToStepSchema).default([]),
    platform: z.string().optional(),
    order: z.number().default(100),
  }),
});

export const collections = {
  articles,
};
