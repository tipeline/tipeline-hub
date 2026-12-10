# Security policy

## Reporting a vulnerability

Please report security problems **privately**, not in a public issue:
[report a vulnerability](https://github.com/tipeline/tipeline-hub/security/advisories/new) (GitHub's
private vulnerability reporting). Only the maintainers see it.

Include the page or file, what an attacker could do, and the steps that show it. We'll confirm we
received it, keep you updated while we fix it, and credit you in the advisory unless you'd rather
not be named.

## What's in scope

This repository is the website at [hub.tipeline.com](https://hub.tipeline.com) and the catalog
file it serves (`hub.json`). For example:

- The site serving an item, a checksum or a signature that doesn't match what was released.
- Anything that lets someone change what the site or `hub.json` serves without a release.
- Cross-site scripting or similar on the site's pages.

Problems with the items themselves (a plugin or workflow doing something it shouldn't):
[tipeline-catalog](https://github.com/tipeline/tipeline-catalog/security/advisories/new).
Problems with Tipeline (how it checks signatures, installs or runs items):
[tipeline](https://github.com/tipeline/tipeline/security/advisories/new).
