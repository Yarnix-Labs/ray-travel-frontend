# API Layer

This folder contains the shared API client and public data services. Admin-specific CRUD lives under `src/admin/services/`.

## Structure

```
src/api/
├── index.ts          # Axios instance, interceptors, API_BASE_URL
├── endpoints.ts      # Central endpoint paths (single source of truth)
├── services/
│   └── public.ts    # Read-only public API (tours, destinations, blogs, things-to-do)
└── README.md        # This file
```

## Usage

### Environment

- **`VITE_API_URL`** – Base API URL (e.g. `http://localhost:5000/api/v1`).

### Public site (marketing pages)

Use **hooks** from `@/hooks/usePublicData` instead of importing from `@/lib/data`:

- `usePublicTours()`, `usePublicTourBySlug(slug)`
- `usePublicDestinations()`, `usePublicDestinationBySlug(slug)`
- `usePublicBlogs()`, `usePublicBlogBySlug(slug)`
- `usePublicThingsToDo()`, `usePublicThingToDoBySlug(slug)`

All hooks call the real API endpoints. Make sure your backend is running and `VITE_API_URL` is set correctly.

### Admin

Admin uses `src/admin/services/` (e.g. `tourService`, `blogService`). Those services use the same axios instance from `@/api` and the same paths from `@/api/endpoints`. Admin hooks live in `@/hooks/useAdminData.ts`.

### Adding a new endpoint

1. Add the path in `src/api/endpoints.ts`.
2. If **public** read-only: add a function in `src/api/services/public.ts` and a hook in `src/hooks/usePublicData.ts`.
3. If **admin** CRUD: add or extend a service in `src/admin/services/` and use `ENDPOINTS.*` for the base path.

## Backend contract (for API connection)

Expected routes (under `VITE_API_URL`):

- **List:** `GET /tours`, `GET /destinations`, `GET /blogs`, `GET /things-to-do`
- **By slug:** `GET /tour-packages/by-slug/:slug` (same pattern for destinations, blogs, things-to-do). If not implemented, the client falls back to fetching the list and finding by slug.
- **By id (admin):** `GET /tour-packages/:id`, `PATCH /tour-packages/:id`, `DELETE /tour-packages/:id`, `POST /tour-packages` (same for other resources).

Auth: send `Authorization: Bearer <token>` (token from `localStorage.getItem("ray_auth_token")`). 401 clears the token and redirects to `/admin/login` when on an admin path.
