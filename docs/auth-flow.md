# Auth Flow Design for "Use it" CTA

## Problem

Visitors should be able to click the **Use it** CTA on any template card, provide their email once, and then be redirected to the Flutter web experience where the full authentication flow lives. When the same visitor returns to the Astro site, they shouldn't need to re-enter their email before being forwarded to Flutter again.

## Goals & Constraints

- Minimize friction by collecting the email only on first use.
- Keep sensitive data inside HttpOnly cookies (no localStorage).
- Avoid building a full auth system in Astro; delegate actual sign-in to Flutter.
- Support multiple templates while reusing the same remembered identity.
- Keep the solution easy to run in local development.

## High-Level Solution

1. **Session cookie** – After the Flutter app confirms the login, it calls back into Astro. Astro verifies the signed payload and stores a long-lived session JWT inside an HttpOnly cookie scoped to the Astro domain.
2. **State token** – When we redirect a user to Flutter, we include a short-lived signed state token that contains the email, template slug, locale, and the return URL.
3. **Frontend helper** – Template cards render a **Use it** button that checks session status via `/api/auth/session`. If a session exists, we skip the email modal and start the handoff immediately. Otherwise, we open an email prompt modal and call `/api/auth/start` to generate a redirect URL.
4. **Callback handler** – The Flutter app redirects back to `/api/auth/callback` with the signed state token. Astro verifies the token, issues the session cookie, and finally redirects the user to the requested template page (or another configured return URL).

## Key Data Contracts

- **State token payload** (10 minute TTL) `{ email, templateSlug, locale, returnPath }`
- **Session token payload** (30 day TTL) `{ email }`

Both tokens are signed with `AUTH_SECRET` using HMAC SHA-256 via `jsonwebtoken`.

## API Surface

| Route                | Method | Purpose                                                                                                                                                                                     |
| -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/auth/session`  | GET    | Checks if the visitor already has a valid session cookie and returns `{ authenticated, email? }`. Clears the cookie automatically if verification fails.                                    |
| `/api/auth/start`    | POST   | Accepts `{ email?, templateSlug, locale, returnPath }`. Uses the provided email or session email to mint a state token and responds with `{ redirectUrl }` pointing at the Flutter web app. |
| `/api/auth/callback` | GET    | Receives `token` (state token) and optional `next` path. Verifies, issues session cookie, and redirects back to the Astro site.                                                             |

## Environment Variables

Add the following to your `.env`:

- `AUTH_SECRET` – random string used to sign JWTs.
- `FLUTTER_AUTH_BASE_URL` – URL of the Flutter web app that accepts `state`, `redirect_uri`, and optional `template` query params.
- `APP_BASE_URL` – public origin of the Astro site, used to build absolute callback URLs (falls back to the incoming request origin in development).

## Deployment Notes

- The project now uses the `@astrojs/node` adapter with `output: "server"`, so deploy to an environment that can run a Node-based server (Vercel, Render, Fly.io, etc.).
- Static pages are still prerendered to keep the Pagefind search index working; API routes remain on-demand.
- If you deploy to another platform, install the matching Astro adapter and update `astro.config.js` accordingly.

## Frontend Plan

1. Extend translations with labels for the new button and modal content.
2. Update `TemplateCard` to render the **Use it** CTA alongside the existing link.
3. Inject a tiny inline script that:
   - Fetches `/api/auth/session` on load and caches the result.
   - Opens a modal for email entry when needed.
   - Posts to `/api/auth/start` and redirects the browser to the Flutter app.
4. Provide minimal styling for the button and modal.

## Future Enhancements

- Add analytics events for CTA clicks and session creation.
- Support logout/"switch account" by clearing the session cookie.
- Validate email domains if certain industries require work emails.
- Persist the last template slug in session to show quick actions on return visits.
