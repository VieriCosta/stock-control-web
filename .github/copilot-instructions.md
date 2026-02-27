This repository is a Vite + React + TypeScript frontend for the StockControl system. These instructions highlight project structure, conventions, and concrete examples to help an AI coding assistant be immediately productive.

- Purpose: Frontend UI for managing products, raw materials, associations and producing a production plan. The frontend expects a backend API at http://localhost:8080.
- Start (dev): `npm run dev` (Vite, default port 5173). Build: `npm run build` (runs `tsc -b` then `vite build`).

Key locations
- Router & layout: [src/app/routes.tsx](src/app/routes.tsx) and [src/app/AppLayout.tsx](src/app/AppLayout.tsx)
- HTTP client: [src/services/api.ts](src/services/api.ts)
- Example service: [src/services/productService.ts](src/services/productService.ts)
- Example page & patterns: [src/pages/Products.tsx](src/pages/Products.tsx)
- Project scripts & deps: [package.json](package.json)
- Project README with high-level notes: [README.md](README.md)

Big-picture architecture
- Single-page React app (Vite). Routing is centralized in `src/app/routes.tsx`; pages are simple React components under `src/pages/` rendered inside `AppLayout` which provides the `Sidebar` and main content area.
- Network layer: a single axios instance in `src/services/api.ts` with baseURL `http://localhost:8080`. Services are thin wrappers that call `api.get|post|delete(...)` and return `response.data` or the axios promise.
- Data flow: pages call service functions (e.g. `getProducts`) inside `useEffect` and refresh after mutations. Error handling is done via `try/catch` and `react-hot-toast` for user-visible errors.

Project-specific conventions and patterns
- Services: one file per resource under `src/services/`. Example: `productService.ts` exports `getProducts`, `createProduct`, `deleteProduct` and the `Product` interface. Use these service functions rather than creating ad-hoc fetch/axios calls.
- Pages: default export React components in `src/pages/`. They follow the pattern: local `loading` state, fetch function `fetchX`, `useEffect` to call it on mount, and mutation handlers that call service functions then re-fetch.
- UI: CSS classes are used from `src/styles/global.css` (no CSS-in-JS). Modal and simple component patterns are implemented inline in pages (see `Products.tsx`). Follow existing class names like `layout`, `main-content`, `page-header`, `primary-btn`, `danger-btn`.
- Routing: Routes are defined under a shared `AppLayout`. Add new pages by creating a file in `src/pages/` and adding a route entry in `src/app/routes.tsx`.

Integration points / API endpoints (discoverable)
- Common endpoints used by services: `/products`, `/raw-materials`, `/associations`, `/production-plan`. The frontend expects the backend to provide standard REST semantics for create/list/delete.
- Base URL is set in `src/services/api.ts`. When writing new services, import `api` from that file to keep configuration centralized.

Examples (copy/paste friendly)
- Example service call (from `productService.ts`):
  - `const response = await api.get('/products'); return response.data;`
- Example fetch pattern in pages (from `Products.tsx`):
  - `useEffect(() => { fetchProducts(); }, []);` where `fetchProducts` wraps a service call with `setLoading` and `try/catch` + `toast.error` on failure.

What to avoid / watch for
- The app assumes a backend running at `http://localhost:8080`. Running UI without the backend will show errors when pages attempt requests.
- No test suite present — changes should be validated by running the dev server and exercising pages manually.
- Keep UI changes consistent with the existing CSS class names and structure; many pages use inline modal markup rather than a shared modal component.

Developer commands
- `npm install` — install deps
- `npm run dev` — start dev server (Vite)
- `npm run build` — Type-check + build
- `npm run preview` — preview build
- `npm run lint` — run ESLint across the codebase

Checklist for PRs and agent tasks
- Reuse `src/services/api.ts` for HTTP client configuration.
- Add routing entries in `src/app/routes.tsx` for new pages.
- Follow the existing page pattern: `loading` state, `fetchX`, `useEffect`, `try/catch` with `react-hot-toast`.
- If adding new API endpoints, mirror naming and structure used in `productService.ts`.

If anything here is unclear or you'd like me to expand examples (e.g., add a shared Modal component, convert services to use a typed response wrapper, or add a small test harness), tell me which area to focus on.
