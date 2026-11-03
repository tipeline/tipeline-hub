# CLAUDE.md

The Tipeline hub site: Astro, fully static, deployed to Cloudflare Workers static assets. See README.md for commands and the release routine.

- `public/hub.json`, `public/{tasks,plugins,apps,images}` and `generated/items/` are written by `npm run publish:hub` in `../tipeline-catalog`. Never edit them by hand; change the catalog and publish.
- `hub.json` is read by every Tipeline install (`apps/core/src/hub/RemoteHubProvider.ts` in `../tipeline`). Keep it small and don't change its existing fields. Longer page data goes in `generated/items/`.
- No server code: anything that needs a backend is a separate decision, because it adds a runtime to maintain.
- The look comes from the docs site and Desktop app: tokens in `src/styles/tokens.css`, IBM Plex, `tl-` class names.
- There is no `tipeline://` link handler in Desktop, so don't add "Install in Tipeline" buttons until there is one.
- `../tipeline-hub-drupal` is the earlier Drupal version, shelved.
