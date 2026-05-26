# PhotoBox Frontend

Vue 3 frontend scaffold for the PhotoBox photography SaaS platform.

## Stack

- Vue 3
- Vue Router
- Vite
- Green and black premium design system

## Frontend Security Protocols

- Content Security Policy, Referrer Policy, and Permissions Policy set in `index.html`
- API client defaults to `credentials: include`, `cache: no-store`, and `redirect: error`
- Session model is memory-first and deliberately avoids persisting access tokens in `localStorage`
- Photographer and client gallery surfaces are separated at the router level
- Redirects and API origins are validated through explicit security helpers
- Short-lived download URLs should be requested on demand from the backend, never cached long term in the UI

## Product Areas

- Photographer authentication shell
- Dashboard overview
- Events and scenes
- Upload center with Fast Lane and Heavy Lane concepts
- Media grid
- Client gallery experience
- Favorites and archive states
- Billing and workspace branding

## Run

Use PowerShell-safe npm commands on this machine:

```powershell
npm.cmd install
npm.cmd run dev
```

## Structure

```text
src/
  components/
  router/
  views/
  styles/
```

## Notes

- The UI scaffold reflects the backend architecture that was reviewed in the PhotoBox backend assessment.
- The routes and cards are intentionally aligned to real backend concepts: events, scenes, upload lanes, galleries, favorites, archives, billing, and workspace settings.
- Security-sensitive frontend logic lives under `src/config`, `src/services`, and `src/utils`.
