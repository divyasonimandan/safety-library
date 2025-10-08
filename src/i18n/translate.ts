import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

// Eager static imports so bundler can tree-shake
import en from "../locales/en/translation.json";
import es from "../locales/es/translation.json";
import ar from "../locales/ar/translation.json";

const dictionaries: Record<Locale, any> = { en, es, ar };

type Path = string;

function get(obj: any, path: Path): any {
	return path
		.split(".")
		.reduce(
			(acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
			obj
		);
}

export function createT(locale: string | undefined) {
	const lang: Locale = isLocale(locale) ? locale : DEFAULT_LOCALE;
	return function t(path: Path, fallback?: string) {
		const value = get(dictionaries[lang], path);
		if (value === undefined) return fallback ?? path;
		return value;
	};
}
