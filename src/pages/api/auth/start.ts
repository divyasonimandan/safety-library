import type { APIRoute } from "astro";
import { createStateToken, readSession } from "../../../utils/auth";

export const prerender = false;

interface StartRequestBody {
	email?: string;
	templateSlug?: string;
	locale?: string;
	returnPath?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeReturnPath(returnPath?: string | null) {
	if (!returnPath) {
		return null;
	}

	if (returnPath.startsWith("http://") || returnPath.startsWith("https://")) {
		try {
			const url = new URL(returnPath);
			return url.pathname + url.hash + url.search;
		} catch {
			return null;
		}
	}

	return returnPath.startsWith("/") ? returnPath : `/${returnPath}`;
}

export const POST: APIRoute = async ({ request, cookies, url }) => {
	let payload: StartRequestBody = {};

	try {
		payload = (await request.json()) as StartRequestBody;
	} catch {
		return new Response(JSON.stringify({ error: "Invalid JSON payload" }), {
			status: 400,
			headers: { "Content-Type": "application/json" },
		});
	}

	const session = readSession(cookies);
	const incomingEmail = payload.email?.trim().toLowerCase();
	const email = incomingEmail || session?.email;

	if (!email) {
		return new Response(JSON.stringify({ error: "Email is required" }), {
			status: 400,
			headers: { "Content-Type": "application/json" },
		});
	}

	if (!EMAIL_REGEX.test(email)) {
		return new Response(JSON.stringify({ error: "Email is invalid" }), {
			status: 400,
			headers: { "Content-Type": "application/json" },
		});
	}

	const flutterBase = import.meta.env.FLUTTER_AUTH_BASE_URL;
	if (!flutterBase) {
		throw new Error("Missing FLUTTER_AUTH_BASE_URL environment variable");
	}

	const callbackOrigin = import.meta.env.APP_BASE_URL || url.origin;

	const returnPath = normalizeReturnPath(payload.returnPath) ?? "/";

	const stateToken = createStateToken({
		email,
		templateSlug: payload.templateSlug,
		locale: payload.locale,
		returnPath,
	});

	const flutterUrl = new URL(flutterBase);
	flutterUrl.searchParams.set("state", stateToken);
	flutterUrl.searchParams.set(
		"redirect_uri",
		new URL("/api/auth/callback", callbackOrigin).toString()
	);

	if (payload.templateSlug) {
		flutterUrl.searchParams.set("template", payload.templateSlug);
	}

	if (payload.locale) {
		flutterUrl.searchParams.set("locale", payload.locale);
	}

	flutterUrl.searchParams.set("returnPath", returnPath);
	flutterUrl.searchParams.set("prefillEmail", email);

	return new Response(
		JSON.stringify({
			redirectUrl: flutterUrl.toString(),
		}),
		{
			headers: {
				"Content-Type": "application/json",
				"Cache-Control": "no-store",
			},
		}
	);
};
