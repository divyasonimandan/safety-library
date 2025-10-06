declare module "@pagefind/default-ui" {
	interface PagefindUIOptions {
		element: string;
		resetStyles?: boolean;
		bundlePath?: string;
		showImages?: boolean;
		showEmptyFilters?: boolean;
		debounceTimeoutMs?: number;
		autofocus?: boolean;
		sort?: {
			key: string;
			order: "asc" | "desc";
		};
	}

	export class PagefindUI {
		constructor(options: PagefindUIOptions);
	}
}
