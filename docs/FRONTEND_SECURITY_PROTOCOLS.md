# PhotoBox Frontend Security Protocols

## Objective

Align the Vue frontend with the backend security posture instead of treating the browser as a generic presentation layer.

## Implemented In This Scaffold

- Content Security Policy in `index.html`
- Referrer policy and permissions policy in `index.html`
- Route metadata separating photographer and client gallery surfaces
- Memory-first session store that avoids token persistence in `localStorage`
- Safe API client defaults:
  - `credentials: include`
  - `cache: no-store`
  - `redirect: error`
- Redirect and API origin validation helpers

## Required Frontend Rules

1. Do not store photographer access tokens or gallery access tokens in `localStorage`.
2. Use backend-issued secure cookies where available, especially for refresh and gallery access flows.
3. Request presigned download URLs only at click time.
4. Keep photographer dashboard state separate from client gallery state.
5. Do not trust query parameters for authorization decisions without backend confirmation.
6. Treat upload status, archive status, and gallery access state as server-owned truth.
7. Avoid rendering unsanitized HTML from backend or user input.

## Recommended Next Additions

- Pinia store with memory-only auth state
- CSRF handling for any cookie-authenticated mutation endpoints
- Centralized error boundary and audit-safe frontend logging
- Security-focused E2E tests for route boundaries and unsafe redirect attempts
