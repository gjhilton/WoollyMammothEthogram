import Link from "next/link";
import type { Bib } from "@/lib/bib";

// Titles from the parser mark species names etc. with <i>…</i>: render those as italics.
const rich = (s: string) => s.split(/<\/?i>/).map((part, n) => (n % 2 ? <i key={n}>{part}</i> : part));

// One reference in Harvard style. With `href`, "Author (Year)" links there.
export default function Citation({ b, citekey, href }: { b?: Bib; citekey: string; href?: string }) {
  if (!b) return href ? <Link href={href}>{citekey}</Link> : <>{citekey}</>;
  const ed = b.editorCount > 1 ? "eds" : "ed.";
  const who = b.authors || (b.editors && !b.booktitle ? `${b.editors} (${ed})` : "Anon.");
  const head = `${who} (${b.year || "n.d."})`;
  const pages = b.pages && `${b.pages.includes("–") ? "pp." : "p."} ${b.pages}`;
  const pub = [b.place, b.publisher].filter(Boolean).join(": ");
  return (
    <>
      {href ? <Link href={href}>{head}</Link> : head}{" "}
      {b.type === "article" ? (
        <>‘{rich(b.title)}’, <i>{b.journal}</i>{b.volume && `, ${b.volume}`}{b.issue && `(${b.issue})`}{pages && `, ${pages}`}.</>
      ) : b.booktitle ? (
        <>‘{rich(b.title)}’, in {b.editors && `${b.editors} (${ed}) `}<i>{rich(b.booktitle)}</i>.{pub && ` ${pub}`}{pages && `, ${pages}`}.</>
      ) : (
        <><i>{rich(b.title)}</i>.{pub && ` ${pub}.`}</>
      )}
      {b.link && <> Available at: <a href={b.link}>{b.link}</a>.</>}
    </>
  );
}
