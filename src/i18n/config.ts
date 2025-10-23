// Locale type and utilities for translation and content functions
export type Locale = "en" | "es" | "ar";

export const SUPPORTED_LOCALES: Locale[] = ["en", "es", "ar"];

export const LOCALE_LABELS: Record<Locale, string> = {
	en: "English",
	es: "Spanish",
	ar: "Arabic",
};

// Used by translate.ts and content.ts for fallback logic
export const DEFAULT_LOCALE: Locale = "en";

// Type guard for locale validation in translate.ts and content.ts
export function isLocale(input: string | undefined): input is Locale {
	return !!input && SUPPORTED_LOCALES.includes(input as Locale);
}

// RTL support for Arabic
export function direction(locale: string) {
	return locale === "ar" ? "rtl" : "ltr";
}

export function getLocaleLabel(locale: string) {
	return LOCALE_LABELS[locale as Locale] ?? locale.toUpperCase();
}
