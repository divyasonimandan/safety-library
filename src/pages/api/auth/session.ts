import type { APIRoute } from "astro";
import { readSession } from "../../../utils/auth";

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => {
	const session = readSession(cookies);
	const body = session
		? { authenticated: true, email: session.email }
		: { authenticated: false };

	return new Response(JSON.stringify(body), {
		headers: {
			"Content-Type": "application/json",
		},
	});
};
