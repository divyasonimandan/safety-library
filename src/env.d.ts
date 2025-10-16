/// <reference types="astro/client" />

interface ImportMetaEnv {
	readonly AUTH_SECRET: string;
	readonly FLUTTER_AUTH_BASE_URL: string;
	readonly APP_BASE_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
