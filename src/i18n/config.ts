// Locale type and utilities for translation and content functions
export type Locale = "en" | "es" | "ar";

// Used by translate.ts and content.ts for fallback logic
export const DEFAULT_LOCALE: Locale = "en";

// Type guard for locale validation in translate.ts and content.ts
export function isLocale(input: string | undefined): input is Locale {
	return input === "en" || input === "es" || input === "ar";
}

// RTL support for Arabic
export function direction(locale: string) {
	return locale === "ar" ? "rtl" : "ltr";
}
