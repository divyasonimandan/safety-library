// Locale metadata and utilities for translation and content functions
export type BaseLocale = "en" | "es" | "ar";

type LocaleMeta = {
	label: string;
	base: BaseLocale;
};

export const LOCALE_META = {
	en: { label: "English (Global)", base: "en" },
	"en-in": { label: "English (India)", base: "en" },
	es: { label: "Spanish (Global)", base: "es" },
	"es-mx": { label: "Spanish (Mexico)", base: "es" },
	ar: { label: "Arabic (Global)", base: "ar" },
	"ar-ae": { label: "Arabic (UAE)", base: "ar" },
} as const satisfies Record<string, LocaleMeta>;

export type Locale = keyof typeof LOCALE_META;

export const SUPPORTED_LOCALES = Object.keys(LOCALE_META) as Locale[];

export const LOCALE_LABELS: Record<Locale, string> = SUPPORTED_LOCALES.reduce(
	(acc, locale) => {
		acc[locale] = LOCALE_META[locale].label;
		return acc;
	},
	{} as Record<Locale, string>
);

// Used by translate.ts and content.ts for fallback logic
export const DEFAULT_LOCALE: Locale = "en";

// Type guard for locale validation in translate.ts and content.ts
export function isLocale(input: string | undefined): input is Locale {
	if (!input) {
		return false;
	}
	return SUPPORTED_LOCALES.includes(input as Locale);
}

export function resolveLocale(input: string | undefined): Locale {
	if (isLocale(input)) {
		return input;
	}
	if (typeof input === "string") {
		const normalised = input.toLowerCase();
		const match = SUPPORTED_LOCALES.find(
			(locale) => locale.toLowerCase() === normalised
		);
		if (match) {
			return match;
		}
	}
	return DEFAULT_LOCALE;
}

export function getBaseLocale(locale: string | undefined): BaseLocale {
	const resolved = resolveLocale(locale);
	return LOCALE_META[resolved].base;
}

export function getLocaleFallbackChain(locale: string | undefined): Locale[] {
	const resolved = resolveLocale(locale);
	const chain: Locale[] = [resolved];
	const baseLocale = LOCALE_META[resolved].base as Locale;
	if (resolved !== baseLocale) {
		chain.push(baseLocale);
	}
	if (!chain.includes(DEFAULT_LOCALE)) {
		chain.push(DEFAULT_LOCALE);
	}
	return chain;
}

// RTL support for Arabic (and Arabic regional variants)
export function direction(locale: string) {
	return getBaseLocale(locale) === "ar" ? "rtl" : "ltr";
}

export function getLocaleLabel(locale: string) {
	const resolved = resolveLocale(locale);
	return LOCALE_LABELS[resolved] ?? resolved.toUpperCase();
}
