import { getCollection } from "astro:content";
import { getLocaleFallbackChain, resolveLocale } from "./config";

export async function getLocalizedTemplates(locale: string | undefined) {
	const resolved = resolveLocale(locale);
	const all = await getCollection("templates");
	const fallbackChain = getLocaleFallbackChain(resolved);
	const templatesBySlug = new Map<string, (typeof all)[number]>();

	for (const candidateLocale of fallbackChain) {
		for (const entry of all) {
			if (!entry.slug.startsWith(`${candidateLocale}/`)) {
				continue;
			}
			const [, ...parts] = entry.slug.split("/");
			const base = parts.join("/");
			if (!base || templatesBySlug.has(base)) {
				continue;
			}
			templatesBySlug.set(base, entry);
		}
	}

	return Array.from(templatesBySlug.values());
}

export async function getAvailableTemplateBaseSlugs() {
	const all = await getCollection("templates");
	const baseSlugs = new Set<string>();
	for (const entry of all) {
		const [, ...parts] = entry.slug.split("/");
		const base = parts.join("/");
		if (base) {
			baseSlugs.add(base);
		}
	}
	return Array.from(baseSlugs);
}

export async function getLocalizedTemplateBySlug(
	locale: string | undefined,
	baseSlug: string
) {
	const all = await getCollection("templates");
	const fallbackChain = getLocaleFallbackChain(locale);
	for (const candidateLocale of fallbackChain) {
		const match = all.find((e) => e.slug === `${candidateLocale}/${baseSlug}`);
		if (match) {
			return match;
		}
	}
	return undefined;
}
