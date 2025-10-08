import { getCollection } from "astro:content";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

export async function getLocalizedTemplates(locale: string | undefined) {
	const lang: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
	const all = await getCollection("templates");
	// Each slug begins with lang/slugName after restructuring.
	return all.filter((e) => e.slug.startsWith(`${lang}/`));
}

export async function getLocalizedTemplateBySlug(
	locale: string | undefined,
	baseSlug: string
) {
	const lang: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
	const all = await getCollection("templates");
	return (
		all.find((e) => e.slug === `${lang}/${baseSlug}`) ||
		all.find((e) => e.slug === `${DEFAULT_LOCALE}/${baseSlug}`)
	);
}
