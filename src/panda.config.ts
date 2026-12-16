import { defineConfig } from "@pandacss/dev";

// Dark mode: colours, plus the drawings (black lines) inverted to white.
const dark = { "--fg": "#e8e8e8", "--bg": "#121212", "--link": "#8cb4ff", colorScheme: "dark", "& img": { filter: "invert(1)" } };

export default defineConfig({
  preflight: true,
  include: ["./app/**/*.tsx"],
  outdir: "styled-system",
  // Phones held upright: use as _phone: { ... } in css().
  conditions: { extend: { phone: "@media (max-width: 40rem)" } },
  globalCss: {
    // Colours follow the system light/dark setting, unless the footer switch has set
    // data-theme="light" or "dark" on <html> (see ThemeSwitch and the root layout).
    ":root": { "--fg": "black", "--bg": "white", "--link": "blue", colorScheme: "light" },
    ':root[data-theme="dark"]': dark,
    "@media (prefers-color-scheme: dark)": { ':root:not([data-theme="light"])': dark },
    body: { color: "var(--fg)", background: "var(--bg)", fontFamily: "serif", margin: 0, lineHeight: 1.5, overflowWrap: "anywhere" },
    a: { color: "var(--link)", textDecoration: "underline" },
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
    blockquote: { paddingLeft: "1rem", borderLeft: "2px solid", fontStyle: "italic" },
  },
});
