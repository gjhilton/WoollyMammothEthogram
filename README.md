# WoollyMammothEthogram

This project is a quick and dirty website to allow browsing of my ethogram dataset. It is for my own use only.

The database contains lookup keys to a bibliography of references exported from zotero.

## Site map

/ COMING SOON (just logo)
/home.html (logo + navigation)
├── /behaviour
│   ├── /behaviour/:id
│   └── ...
├── /evidence
│   ├── /evidence/:id
│   └── ...
├── /references
│   ├── /references/:id
│   └── ...
└── /about

## Technology

- Next.js rendering to static pages to be served fro mGithub Pages
- Panda.css

## Design

I will address the design myself in a separate later pass. For now do the most minimal possible thing - black and white with blue underlined links. At this stage we willl not support dark mode or mobile devices.

A robots.txt should assert that the site must not be crawed or indexed.

At all times emphasise simplicity and clarity. Keep the codebase as small and simple as possible

## Usage

Needs Node 22.5+ (for built-in `node:sqlite`) and pnpm. The data files in `data/` (`mammoth.db`, `WRE-mammoth.bib`) are gitignored, so the site builds only on a machine that has them.

- `pnpm install`: install dependencies (also runs `panda codegen`)
- `pnpm dev`: local dev server
- `pnpm build`: static export to `out/`
- `pnpm deploy`: build and push `out/` to the `gh-pages` branch

Pages are served under `/WoollyMammothEthogram` by default. Set `BASE_PATH=` (empty) to build for a domain root, e.g. `BASE_PATH= pnpm build` for local checking with `npx serve out`.
