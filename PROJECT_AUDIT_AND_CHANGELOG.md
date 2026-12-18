# ASG Admin Portal — Pretty-inspired visual refresh

## Scope
- Source of truth: original ASG project archive (`ASG.zip`).
- Visual reference: the remixed Framer project **Pretty Template (copy)**.
- The Framer project was inspected for its dark surface treatment, soft gradient lighting, restrained borders, rounded cards, typography hierarchy, and responsive presentation.
- This is a presentation-only refresh. The React application remains the ASG admin portal; the Framer template is not imported as application code.

## Changes made
- Added a dark charcoal visual theme with subtle gold accent lighting and restrained glass-like top navigation.
- Restyled existing sidebar, active navigation, content surfaces, form fields, tables, borders, shadows, focus states, and scrollbars through CSS overrides.
- Applied a matching dark premium treatment to the existing login card and inputs.
- Added CSS hook classes to the existing admin shell and login markup only.
- Preserved all original page components and existing controls, routes, event handlers, authentication flow, form validation, member/payment/report operations, and local data logic.

## Explicitly not added
- No new dashboard or insights modules, KPI cards, charts, business features, sliders, or mock data.
- No new backend, database integration, API, or architecture changes.
- No replacement of original React components with Framer components.

## Files changed
- `frontend/src/index.css`
- `frontend/src/components/admin/AdminLayout.jsx` (CSS hooks only)
- `frontend/src/pages/admin/LoginPage.jsx` (CSS hooks only)

## Validation
- Source edits were limited to the files listed above; existing page and engine files were left untouched.
- `npm test -- --reporter=dot` could not run because the existing local Vitest executable was not executable (`Permission denied`).
- `npm ci` did not complete within the available execution window.
- `npm run build` could not run because Vite was unavailable after the incomplete dependency install (`vite: not found`).
- Browser-level screenshots and interaction tests have not been completed. Please run `npm ci`, `npm test`, and `npm run build` in an environment with package registry access before deployment.

## Existing architecture note
The original archive includes an H2 database artifact and SQL backup, but this frontend source contains browser-side IndexedDB logic. No verifiable backend API implementation was found in the original project source. This visual refresh does not change that architecture.
