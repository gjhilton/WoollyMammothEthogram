// Build-time access to data/mammoth.db (read-only, Node's built-in SQLite).
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("../data/mammoth.db", { readOnly: true });
const all = <T>(sql: string, ...args: string[]) => db.prepare(sql).all(...args) as T[];

export type Inference = {
  id: number; behaviour: string; citekey: string | null; page: string | null;
  inferred_by: "source" | "gjh"; disputed: number; claim: string; quote: string | null;
  techniques: string | null; specimens: string | null; notes: string | null;
};

// URL-safe id for any name or citekey.
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Rows with a slug attached; throws if two names map to the same slug.
function withSlugs<T>(rows: T[], key: (r: T) => string) {
  const seen = new Map<string, string>();
  return rows.map((r) => {
    const s = slug(key(r));
    if (seen.has(s)) throw new Error(`slug collision: "${seen.get(s)}" and "${key(r)}"`);
    seen.set(s, key(r));
    return { ...r, slug: s };
  });
}

const find = <T extends { slug: string }>(rows: T[], s: string) => {
  const row = rows.find((r) => r.slug === s);
  if (!row) throw new Error(`not found: ${s}`);
  return row;
};

type Behaviour = { name: string; category: string; description: string | null; sex: string | null; age_class: string | null };
type Technique = { name: string; evidence: string; description: string | null };
type Reference = { citekey: string; status: string; notes: string | null };

export const behaviours = () => withSlugs(all<Behaviour>("SELECT * FROM behaviour ORDER BY name"), (r) => r.name);
export const techniques = () => withSlugs(all<Technique>("SELECT * FROM technique ORDER BY name"), (r) => r.name);
export const references = () => withSlugs(all<Reference>("SELECT * FROM reference ORDER BY citekey COLLATE NOCASE"), (r) => r.citekey);

// Group names, alphabetical.
const names = (table: string) => all<{ name: string }>(`SELECT name FROM ${table} ORDER BY name COLLATE NOCASE`).map((r) => r.name);
export const categories = () => names("category");
export const evidenceGroups = () => names("evidence");

export function behaviour(s: string) {
  const b = find(behaviours(), s);
  return { ...b, inferences: all<Inference>("SELECT * FROM v_inference WHERE behaviour = ? ORDER BY citekey, id", b.name) };
}

export function technique(s: string) {
  const t = find(techniques(), s);
  return {
    ...t,
    inferences: all<Inference>(
      `SELECT v.* FROM v_inference v JOIN inference_technique it ON it.inference_id = v.id
       WHERE it.technique = ? ORDER BY v.behaviour, v.citekey, v.id`, t.name),
  };
}

export function reference(s: string) {
  const r = find(references(), s);
  return { ...r, inferences: all<Inference>("SELECT * FROM v_inference WHERE citekey = ? ORDER BY id", r.citekey) };
}
