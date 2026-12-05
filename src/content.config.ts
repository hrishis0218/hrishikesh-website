import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const commonWritingFields = z.object({
	title: z.string(),
	originalTitle: z.string().optional(),
	dateLabel: z.string().optional(),
	date: z.coerce.date(),
	description: z.string().optional(),
	contentNote: z.string().optional(),
	language: z.string().default('en'),
	script: z.enum(['Latin', 'Devanagari', 'Arabic', 'Other']).default('Latin'),
	tags: z.array(z.string()).default([]),
	draft: z.boolean().default(false),
});

const poems = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/poems' }),
	schema: commonWritingFields.extend({
		form: z.enum(['sher', 'ghazal', 'kavita']).default('kavita'),
	}),
});

const philosophy = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/philosophy' }),
	schema: commonWritingFields,
});

export const collections = { poems, philosophy };