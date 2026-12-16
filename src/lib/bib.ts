// Build-time lookup of bibliographic details from the Zotero export.
import { readFileSync } from "node:fs";
import { initSync, parse, type Name } from "@retorquere/bibtex-parser";

initSync({ module: readFileSync("node_modules/@retorquere/bibtex-parser/dist/bibtex_parser_bg.wasm") });

export type Bib = {
  type: string; authors: string; editors: string; editorCount: number; year: string;
  title: string; journal: string; booktitle: string; volume: string; issue: string; pages: string;
  publisher: string; place: string; link: string; sortKey: string;
};

// Harvard names: "Surname, I.J., Surname, I. and Surname, I."
const initials = (given = "") => given.split(/[\s.]+/).filter(Boolean).map((g) => g.split("-").map((p) => p[0] + ".").join("-")).join("");
const person = (n: Name) => n.name ?? `${[n.prefix, n.lastName].filter(Boolean).join(" ")}, ${initials(n.firstName)}`;
const names = (ns: Name[] = []) => {
  const all = ns.map(person);
  return all.length > 1 ? `${all.slice(0, -1).join(", ")} and ${all.at(-1)}` : all.join("");
};
const text = (v: unknown) => (Array.isArray(v) ? v.join("; ") : typeof v === "string" ? v : "");

const entries = new Map<string, Bib>(
  parse(readFileSync("../data/WRE-mammoth.bib", "utf8")).entries.map(({ key, type, fields: f }) => {
    const authors = names(f.author);
    const year = (text(f.date) || text(f.year)).slice(0, 4);
    const doi = text(f.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//, "");
    return [key, {
      type, authors, year,
      editors: names(f.editor), editorCount: f.editor?.length ?? 0,
      title: text(f.title),
      journal: text(f.journaltitle) || text(f.journal),
      booktitle: text(f.booktitle),
      volume: text(f.volume), issue: text(f.number),
      pages: text(f.pages).replace(/-+/g, "–"),
      publisher: text(f.publisher) || text(f.institution) || text(f.school),
      place: text(f.location) || text(f.address),
      link: doi ? `https://doi.org/${doi}` : text(f.url),
      sortKey: `${f.author?.[0]?.lastName ?? f.author?.[0]?.name ?? f.editor?.[0]?.lastName ?? key} ${year} ${text(f.title)}`.toLowerCase(),
    }];
  }),
);

export const bib = (citekey: string) => entries.get(citekey);
