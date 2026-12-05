import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const commonWritingFields = z.object({
	title: z.string(),
	date: z.coerce.date(),
	description: z.string().optional(),
	tags: z.array(z.string()).default([]),
	draft: z.boolean().default(false),
});

const poems = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/poems' }),
	schema: commonWritingFields.extend({
		language: z.string().default('en'),
		script: z.enum(['Latin', 'Devanagari', 'Arabic', 'Other']).default('Latin'),
	}),
});

const philosophy = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/philosophy' }),
	schema: commonWritingFields,
});

const journal = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
	schema: commonWritingFields,
});

export const collections = { poems, philosophy, journal };
