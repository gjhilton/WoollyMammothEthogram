// Build-time lookup of bibliographic details from the Zotero export.
import { readFileSync } from "node:fs";
import { initSync, parse, type Name } from "@retorquere/bibtex-parser";

initSync({ module: readFileSync("node_modules/@retorquere/bibtex-parser/dist/bibtex_parser_bg.wasm") });

export type Bib = {
  authors: string; year: string; title: string; container: string;
  volume: string; pages: string; doi: string; url: string;
};

const names = (ns: Name[] = []) =>
  ns.map((n) => n.name ?? [n.firstName, n.prefix, n.lastName].filter(Boolean).join(" ")).join(", ");

const entries = new Map<string, Bib>(
  parse(readFileSync("data/WRE-mammoth.bib", "utf8")).entries.map(({ key, fields: f }) => [
    key,
    {
      authors: names(f.author) || (f.editor ? names(f.editor) + " (eds)" : ""),
      year: (f.date ?? f.year ?? "").slice(0, 4),
      title: f.title ?? "",
      container: f.journaltitle ?? f.booktitle ?? (Array.isArray(f.publisher) ? f.publisher.join(", ") : ""),
      volume: f.volume ?? "",
      pages: f.pages ?? "",
      doi: f.doi ?? "",
      url: f.url ?? "",
    },
  ]),
);

export const bib = (citekey: string) => entries.get(citekey);
