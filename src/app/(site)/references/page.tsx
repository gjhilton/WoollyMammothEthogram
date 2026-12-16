import { css } from "@/styled-system/css";
import Citation from "../Citation";
import { references } from "@/lib/db";
import { bib } from "@/lib/bib";

export default function References() {
  const refs = references()
    .map((r) => ({ ...r, bib: bib(r.citekey) }))
    .sort((a, b) => (a.bib?.sortKey ?? a.citekey.toLowerCase()).localeCompare(b.bib?.sortKey ?? b.citekey.toLowerCase()));
  return (
    <>
      <h1>References ({refs.length})</h1>
      <ul className={css({ listStyleType: "none", paddingLeft: "2rem", textIndent: "-2rem" })}>
        {refs.map((r) => (
          <li key={r.slug} className={css({ marginBottom: "0.5rem" })}>
            <Citation b={r.bib} citekey={r.citekey} href={`/references/${r.slug}`} />
          </li>
        ))}
      </ul>
    </>
  );
}
