import { defineConfig } from "astro/config";

export default defineConfig({
	i18n: {
		defaultLocale: "en",
		locales: ["en", "es", "ar"],
		routing: {
			prefixDefaultLocale: true,
		},
	},
});
