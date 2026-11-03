import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  collections: defineCollection({
    loader: file('content/collections.yml'),
    schema: z.object({
      name: z.string(),
      summary: z.string(),
      items: z.array(z.string().regex(/^(plugin|task|app)\/.+/)).min(1),
    }),
  }),
};
