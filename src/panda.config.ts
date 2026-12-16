import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  preflight: true,
  include: ["./app/**/*.tsx"],
  outdir: "styled-system",
  globalCss: {
    body: { color: "black", background: "white", fontFamily: "serif", maxWidth: "50rem", margin: "2rem", lineHeight: 1.5 },
    a: { color: "blue", textDecoration: "underline" },
    'a[href^="http"]::after': { content: '"\\00a0↗️"' },
    "h1, h2": { fontWeight: "bold", margin: "1rem 0" },
    h1: { fontSize: "1.5rem" },
    h2: { fontSize: "1.25rem" },
    "p, ul, blockquote, section": { marginBottom: "1rem" },
    ul: { listStyleType: "disc", paddingLeft: "1.5rem" },
    blockquote: { paddingLeft: "1rem", borderLeft: "2px solid black", fontStyle: "italic" },
  },
});
