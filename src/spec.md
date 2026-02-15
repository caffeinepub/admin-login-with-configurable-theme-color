# Specification

## Summary
**Goal:** Add a fixed-credential admin login and an admin-controlled, backend-persisted theme primary color setting applied consistently across the UI.

**Planned changes:**
- Create an admin login screen that authenticates against the provided fixed admin email/password and gates admin-only screens.
- Implement admin session persistence across refresh with logout to clear the session.
- Store/verify the admin password using a one-way hash (no plaintext storage/transmission).
- Add an authenticated admin settings screen to choose a primary theme color (e.g., via color picker or palette) and save it to the backend.
- Apply the saved theme color across the UI (accents, buttons, links, focus rings) for all users on page load, with a sensible non-blue/non-purple default and consistent typography/spacing/styling.

**User-visible outcome:** An admin can log in using the provided credentials, stay logged in across refreshes until logout, and change the site’s primary theme color from an admin setting so the updated color is applied consistently without code changes or redeploys.
