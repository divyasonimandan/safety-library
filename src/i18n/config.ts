export const SUPPORTED_LOCALES = ["en", "es", "ar"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(input: string | undefined): input is Locale {
	return !!input && SUPPORTED_LOCALES.includes(input as Locale);
}

export function direction(locale: Locale) {
	return locale === "ar" ? "rtl" : "ltr";
}
