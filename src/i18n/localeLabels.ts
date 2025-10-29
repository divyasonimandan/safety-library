import type { Locale } from "./config";

export const LOCALE_LABELS: Record<Locale, string> = {
	en: "English",
	es: "Spanish",
	ar: "Arabic",
};

export function getLocaleLabel(locale: string) {
	return LOCALE_LABELS[locale as Locale] ?? locale.toUpperCase();
}
