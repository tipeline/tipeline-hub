# Contributing to Tipeline Hub

Thanks for helping improve the hub. Bug reports and pull requests for the site are welcome.

## What belongs in this repo

This repo is the website: pages, components, styles and collections. The catalog itself
(workflows, plugins, apps, their descriptions, changelogs and screenshots) is not edited here.

| You want to change | Where |
|---|---|
| Layout, styles, components, pages | `src/` in this repo |
| Collections on the home page | `content/collections.yml` in this repo |
| An item's files, name, description, tags or screenshots | [tipeline-catalog](https://github.com/tipeline/tipeline-catalog), not this repo |

`public/hub.json`, `public/{workflows,plugins,apps,images}` and `generated/items/` are
written by the catalog's publish step. Pull requests that edit them by hand will be closed,
because the next publish would overwrite the change anyway. If something in them is wrong,
open an issue.

## Before your first pull request: sign the CLA

Every contributor signs the [Tipeline Contributor License Agreement](https://github.com/tipeline/tipeline/blob/main/CLA.md)
once; it covers this repo too. When you open your first pull request, the CLA bot will
comment with instructions. If you contribute for your employer, your company also needs to
sign the [Corporate CLA](https://github.com/tipeline/tipeline/blob/main/CLA-CORPORATE.md).

## Development

You need Node.js 24 (see `.nvmrc`).

```bash
npm install
npm run dev     # local site with live reload
npm run check   # type-check
npm test        # unit tests for the scripts in scripts/
npm run build   # verify the catalog files, then build into dist/
```

Run `npm run check`, `npm test` and `npm run build` before opening a pull request, and keep each
pull request focused on one change. **Changes to the scripts in `scripts/` come with tests** in
`test/` that would fail without the change.

## Branches

**Open your pull request against `dev`, not `main`.** Merging to `main` deploys the site.

## Ground rules

- No server code. The site is fully static; anything that needs a backend is a separate
  discussion, so open an issue first.
- Keep the look consistent with the docs site and the Desktop app: use the tokens in
  `src/styles/tokens.css`, IBM Plex and `tl-` class names.
- Using the Tipeline name and logo is covered by the
  [trademark policy](https://github.com/tipeline/tipeline/blob/main/TRADEMARKS.md), not by
  the code license.

## License

By contributing, you agree that your contribution is licensed under the
[Apache License 2.0](LICENSE), as described in the CLA.
