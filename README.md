# Tipeline Hub

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/tipeline/tipeline-hub/badge)](https://scorecard.dev/viewer/?uri=github.com/tipeline/tipeline-hub)

The public hub for Tipeline: a static site built with Astro and hosted on Cloudflare. It has
the pages people browse, and the `hub.json` and files Tipeline downloads. There's no server
or database.

## Where things live

| What | Where | Edited |
|---|---|---|
| Pages, components, styles | `src/` | By hand |
| Collections | `content/collections.yml` | By hand |
| Catalog and downloads | `public/hub.json`, `public/workflows`, `public/plugins`, `public/apps`, `public/images` | Generated |
| Item page data | `generated/items/*.json` | Generated |

Generated files come from `npm run publish:hub` in the [tipeline-catalog](https://github.com/tipeline/tipeline-catalog) repo, which
is also where item names, descriptions, tags, changelogs and screenshots are edited. Don't
edit them here: the next publish replaces them.

Everything in this repo is public once it's deployed, and Cloudflare only needs this repo to
build the site.

## Commands

```bash
npm install
npm run dev       # local site with live reload
npm run check     # type-check
npm test          # unit tests for the scripts in scripts/
npm run verify    # every file in hub.json exists and matches its checksum
npm run build     # verify, then build into dist/
npx wrangler dev  # serve dist/ the way Cloudflare does
```

## Publishing a release

1. In `tipeline-catalog`, run `npm run publish:hub`.
2. Here, review the changes on a branch and open a pull request.
3. Check the preview, then merge to `main`.

Merging is what releases: Tipeline auto-updates minor and patch versions, and Core refuses
downgrades. To undo a bad release, publish a higher version; rolling back the site doesn't
undo it for people who already updated.

## Deploying

The site is set up for Cloudflare Workers static assets (`wrangler.jsonc`). To connect it once:

1. In Cloudflare, go to Workers & Pages → Create → Import a repository, and pick this repo.
2. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`.
3. Add the custom domain `hub.tipeline.com`.

If the domain changes, update `site` in `astro.config.mjs`. The address shown on the site
comes from there.

Tipeline includes this hub by default, so people don't need to add it themselves.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md). The code is licensed under the
[Apache License 2.0](LICENSE); the Tipeline name and logo are trademarks and are not covered
by it (see [NOTICE](NOTICE)).
