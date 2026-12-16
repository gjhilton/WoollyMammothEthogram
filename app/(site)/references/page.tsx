import Link from "next/link";
import { references } from "@/lib/db";
import { bib } from "@/lib/bib";

export default function References() {
  return (
    <>
      <h1>References</h1>
      <ul>
        {references().map((r) => {
          const b = bib(r.citekey);
          return (
            <li key={r.slug}>
              <Link href={`/references/${r.slug}`}>{r.citekey}</Link>
              {b && ` ${b.authors.split(",")[0]} ${b.year}, ${b.title}`}
            </li>
          );
        })}
      </ul>
    </>
  );
}
