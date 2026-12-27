import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      // Lower numbers are listed first.
      order: z.number(),
      // Featured projects get the large spots at the top of the Computers page.
      featured: z.boolean().default(false),
      highlights: z.array(z.string()).default([]),
      stack: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), url: z.url() })),
      images: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { projects };
