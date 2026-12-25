# AGENTS.md

- Every page under `src/pages` renders the `SEO` component, and `index.html` keeps no page-specific meta (description / og: / twitter:) so per-page values are never shadowed.
- The demo cart uses a single CartProvider inside BrowserRouter; keep its contents in React memory only, so no persistent personal data or second cart state is introduced.
