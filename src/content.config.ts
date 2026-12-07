import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per article, one file per language: src/content/blog/<slug>/<lang>.md
const blog = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    /** YouTube video id — shows the video above the article */
    youtube: z.string().regex(/^[\w-]{11}$/).optional(),
    /** the article's engraving (made by scripts/blog-art.mjs), shown above the text and in the blog's list */
    cover: image().optional(),
    coverAlt: z.string().default(''),
    /** search phrases the article answers: the page's keywords meta tag and its structured data */
    keywords: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
