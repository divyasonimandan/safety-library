import {
	DEFAULT_LOCALE,
	getLocaleFallbackChain,
	resolveLocale,
	type Locale,
} from "./config";

import en from "../locales/en/translation.json";
import enIn from "../locales/en-in/translation.json";
import es from "../locales/es/translation.json";
import esMx from "../locales/es-mx/translation.json";
import ar from "../locales/ar/translation.json";
import arAe from "../locales/ar-ae/translation.json";

const dictionaries: Record<Locale, any> = {
	en,
	"en-in": enIn,
	es,
	"es-mx": esMx,
	ar,
	"ar-ae": arAe,
};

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
	const lang = resolveLocale(locale ?? DEFAULT_LOCALE);
	const fallbackLocales = getLocaleFallbackChain(lang);
	return function t<Value = string>(path: Path, fallback?: Value): Value {
		for (const candidate of fallbackLocales) {
			const dict = dictionaries[candidate];
			if (!dict) {
				continue;
			}
			const value = get(dict, path);
			if (value !== undefined) {
				return value as Value;
			}
		}
		if (fallback !== undefined) {
			return fallback;
		}
		return path as unknown as Value;
	};
}

export type TranslateFn = ReturnType<typeof createT>;
