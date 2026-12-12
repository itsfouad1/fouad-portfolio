# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Personal portfolio identity

Use the original Fouad logo for each language and the approved portrait. Apply the navy, petrol and turquoise palette, Inter for English, and Thmanyah Sans for Arabic. Keep white as the default theme, mirror the layout for RTL, and treat the visual reference as layout guidance. Keep published and draft content connected to the existing dashboard. The redesign V2 can extend across the full portfolio. Run it locally and verify both languages, themes and responsive layouts before review.

Use project cards with a visual cover and an editorial case-study dialog with chapter navigation. Retain the dotted-gradient footer with outlined social links and a filled contact action. Show project media and footer links when configured in the dashboard.
