import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  preflight: true,
  include: ["./app/**/*.tsx"],
  outdir: "styled-system",
  // Phones held upright: use as _phone: { ... } in css().
  conditions: { extend: { phone: "@media (max-width: 40rem)" } },
  globalCss: {
    body: { color: "black", background: "white", fontFamily: "serif", margin: 0, lineHeight: 1.5, overflowWrap: "anywhere" },
    a: { color: "blue", textDecoration: "underline" },
    'a[href^="http"]::after': { content: '"\\00a0↗️"' },
    "h1, h2": { fontWeight: "bold", margin: "1rem 0" },
    h2: { fontSize: "1.25rem" },
    "p, ul, blockquote, section": { marginBottom: "1rem" },
    ul: { listStyleType: "disc", paddingLeft: "1.5rem" },
    // Page contents run in columns (see main in the site layout): the title spans them,
    // and items, inferences and headings are not split across a column break.
    h1: { fontSize: "1.5rem", columnSpan: "all" },
    "section, p, blockquote, li": { breakInside: "avoid" },
    "h2, h3": { breakAfter: "avoid" },
    blockquote: { paddingLeft: "1rem", borderLeft: "2px solid black", fontStyle: "italic" },
  },
});
