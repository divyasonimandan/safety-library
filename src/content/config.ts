import { defineCollection, z } from "astro:content";

// Define the schema for the templates collection
const templatesCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		description: z.string(),
		category: z.string(),
		author: z.string(),
		coverImage: z.string(),
	}),
});

// Export a single `collections` object to register your collection(s)
export const collections = {
	templates: templatesCollection,
};
