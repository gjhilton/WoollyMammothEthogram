# Woolly Mammoth Ethogram

A static website for browsing the woolly mammoth ethogram: behaviours, evidence types, specimens and references.

## Sources of truth

The data is not in git. Each build reads it fresh from:

- `data/mammoth.db`: the SQLite database (the local copy is the master)
- `data/WRE-mammoth.bib`: Better BibTeX export from Zotero (Zotero is the master; re-export to update)

The build fails if either is missing or inconsistent.

## Usage

Run these from `src/`:

- `pnpm install`: first time only
- `pnpm dev`: development server at http://localhost:3000/WoollyMammothEthogram/home
- `pnpm preview`: build and serve on the LAN at http://finisafricae.local:4789/home
- `pnpm release`: build locally and publish to https://gjhilton.github.io/WoollyMammothEthogram/

## Publishing

`pnpm release` (`src/release.sh`) builds the site on this machine. It uploads the result as `site.tgz` on the `site` GitHub release, then starts the Pages workflow (`.github/workflows/pages.yml`), which deploys that file. The database, the .bib file and the built site never go into git. Anyone with the URL can read the published pages; every page is marked `noindex`. Needs `gh`, logged in.

The published build leaves out all notes fields (`PUBLISH=1`). Local builds show them.

A git hook (`.githooks/pre-push`) runs `pnpm release` in the background on every push to `main`, logging to `.git/release.log`. It skips the release if there are uncommitted changes. After a fresh clone, enable it with `git config core.hooksPath .githooks`.

## Layout

- `artwork/`: logo artwork
- `audit/`: prompt log
- `data/`: database and bibliography (gitignored)
- `src/`: the web app (Next.js static export, Panda CSS)
