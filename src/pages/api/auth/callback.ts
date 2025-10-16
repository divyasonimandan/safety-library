import type { APIRoute } from "astro";
import { verifyStateToken, writeSession } from "../../../utils/auth";

export const prerender = false;

function normalizeReturnPath(returnPath?: string | null) {
	if (!returnPath) {
		return "/";
	}

	if (returnPath.startsWith("http://") || returnPath.startsWith("https://")) {
		try {
			const url = new URL(returnPath);
			return url.pathname + url.search + url.hash;
		} catch {
			return "/";
		}
	}

	return returnPath.startsWith("/") ? returnPath : `/${returnPath}`;
}

export const GET: APIRoute = async ({ url, cookies }) => {
	const token = url.searchParams.get("token") || url.searchParams.get("state");

	if (!token) {
		return new Response("Missing token", { status: 400 });
	}

	let payload;

	try {
		payload = verifyStateToken(token);
	} catch (error) {
		return new Response("Invalid or expired token", { status: 400 });
	}

	const secure = url.protocol === "https:";
	writeSession(cookies, payload.email, secure);

	const requestedNext = url.searchParams.get("next") || payload.returnPath;
	const nextPath = normalizeReturnPath(requestedNext);

	const appBase = import.meta.env.APP_BASE_URL || url.origin;
	const redirectUrl = new URL(nextPath, appBase).toString();

	return Response.redirect(redirectUrl, 302);
};
