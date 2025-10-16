import type { AstroCookies } from "astro";
import jwt from "jsonwebtoken";

const SESSION_COOKIE_NAME = "safety_session";
const SESSION_EXPIRY_SECONDS = 60 * 60 * 24 * 30; // 30 days
const STATE_EXPIRY_SECONDS = 60 * 10; // 10 minutes

type SessionPayload = jwt.JwtPayload & {
	email: string;
};

type StatePayload = jwt.JwtPayload & {
	email: string;
	templateSlug?: string;
	locale?: string;
	returnPath?: string;
};

function getSecret(): string {
	const secret = import.meta.env.AUTH_SECRET;
	if (!secret) {
		throw new Error("Missing AUTH_SECRET environment variable");
	}
	return secret;
}

export function createStateToken(payload: Omit<StatePayload, "iat" | "exp">) {
	return jwt.sign(payload, getSecret(), {
		expiresIn: STATE_EXPIRY_SECONDS,
	});
}

export function verifyStateToken(token: string): StatePayload {
	return jwt.verify(token, getSecret()) as StatePayload;
}

export function createSessionToken(email: string) {
	return jwt.sign({ email }, getSecret(), {
		expiresIn: SESSION_EXPIRY_SECONDS,
	});
}

export function readSession(cookies: AstroCookies): SessionPayload | null {
	const token = cookies.get(SESSION_COOKIE_NAME)?.value;
	if (!token) {
		return null;
	}

	try {
		return jwt.verify(token, getSecret()) as SessionPayload;
	} catch (error) {
		cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
		return null;
	}
}

export function writeSession(
	cookies: AstroCookies,
	email: string,
	secure: boolean
) {
	const token = createSessionToken(email);
	cookies.set(SESSION_COOKIE_NAME, token, {
		httpOnly: true,
		secure,
		sameSite: "lax",
		path: "/",
		maxAge: SESSION_EXPIRY_SECONDS,
	});
}

export function clearSession(cookies: AstroCookies) {
	cookies.delete(SESSION_COOKIE_NAME, { path: "/" });
}

export function getSessionCookieName() {
	return SESSION_COOKIE_NAME;
}
