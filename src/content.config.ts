import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			kind: z.string(),
			stack: z.array(z.string()),
			// The point where the project plugs into someone else's system: a real path or identifier, and what happens there.
			seam: z.object({ where: z.string(), what: z.string() }),
			// The steps of how the project works, drawn as a flow on its page.
			flow: z.array(z.string()).optional(),
			image: z.object({ src: image(), alt: z.string(), caption: z.string() }).optional(),
			repo: z.url().optional(),
			links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
			featured: z.boolean().default(false),
			order: z.number(),
		}),
});

export const collections = { projects };
