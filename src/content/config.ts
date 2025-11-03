import { defineCollection, z } from "astro:content";

const templatesCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		description: z.string(),
		category: z.string(),
		author: z.string(),
		coverImage: z.string(),
		featured: z.boolean().optional(),
	}),
});

export const collections = {
	templates: templatesCollection,
};
