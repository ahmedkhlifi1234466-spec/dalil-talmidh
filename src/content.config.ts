import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    category: z.enum(['platforms', 'grades', 'calendar', 'registration']),
    keywords: z.array(z.string()),
    publishedAt: z.date(),
    updatedAt: z.date(),
    officialUrl: z.string().optional(),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
  }),
});

export const collections = {
  guides,
};
