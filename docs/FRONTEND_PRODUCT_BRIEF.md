# PhotoBox Frontend Product Brief

## Objective

Create a premium Vue 3 frontend for PhotoBox that expresses two distinct product surfaces:

- Photographer control plane
- Client gallery experience

## Design Direction

- Base colors: black, graphite, charcoal
- Accent colors: emerald green and neon green
- Visual character: cinematic, modern, premium, photography-focused
- UX tone: operational clarity for photographers and editorial elegance for clients

## Must-Represent Backend Concepts

- Workspace
- Event
- Scene
- Photo asset
- Fast Lane upload
- Heavy Lane upload
- Publish state
- Visibility state
- Favorite selection
- Archive job state
- Billing and storage entitlement

## Frontend Modules

1. Auth and onboarding
2. Dashboard shell
3. Events and scenes management
4. Upload center
5. Media operations grid
6. Client gallery access and viewing
7. Favorites and proofing
8. Archive generation and downloads
9. Billing and checkout
10. Workspace branding and settings

## API Alignment

- Photographer auth should consume `/api/user/*`
- Dashboard and media management should consume `/api/gallery/*`
- Bulk upload UX should consume `/api/v1/ingestion/bulk/`
- Client gallery flows should consume `/api/galleries/*`
- Billing and checkout should consume `/api/checkout/*` and `/api/billing/*`

## UX Principle

Do not flatten the product into a generic gallery UI. Preserve the backend's real operating model and expose meaningful asynchronous states to the user.
