import { defineConfig } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
	integrations: [
		icon({
			include: {
				"material-symbols": ["globe-asia-sharp"],
			},
		}),
	],
	i18n: {
		defaultLocale: "en",
		locales: ["en", "en-in", "es", "es-mx", "ar", "ar-ae"],
		routing: {
			prefixDefaultLocale: true,
		},
	},
});
