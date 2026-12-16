// Build-time access to data/mammoth.db (read-only, Node's built-in SQLite).
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("../data/mammoth.db", { readOnly: true });
// The published build (PUBLISH=1, set by release.sh) leaves out every notes field; local builds show them.
const publishing = process.env.PUBLISH === "1";
const all = <T>(sql: string, ...args: string[]) =>
  db.prepare(sql).all(...args).map((r) => (publishing && "notes" in r ? { ...r, notes: null } : r)) as T[];

export type Inference = {
  id: number; behaviour: string; citekey: string | null; page: string | null;
  inferred_by: "source" | "gjh"; disputed: number; claim: string; quote: string | null;
  techniques: string[]; specimens: string[]; notes: string | null;
};

// Inferences with their techniques and specimens as arrays. (Read from the link tables:
// some specimen names contain "; ", so v_inference's joined lists can't be split.)
function inferences(where: string, arg: string, order = "i.behaviour, i.citekey, i.id") {
  return all<Inference & { techniques: string; specimens: string }>(
    `SELECT i.*,
       (SELECT json_group_array(technique) FROM (SELECT technique FROM inference_technique WHERE inference_id = i.id ORDER BY technique)) AS techniques,
       (SELECT json_group_array(specimen) FROM (SELECT specimen FROM inference_specimen WHERE inference_id = i.id ORDER BY specimen)) AS specimens
     FROM inference i WHERE ${where} ORDER BY ${order}`, arg,
  ).map((r) => ({ ...r, techniques: JSON.parse(r.techniques) as string[], specimens: JSON.parse(r.specimens) as string[] }));
}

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
type Specimen = {
  name: string; level: string; taxon: string; site: string | null; sex: string | null; age_class: string | null;
  catalogue_number: string | null; institution: string | null; notes: string | null;
};
type Site = { name: string; region: string | null; country: string | null; latitude: number | null; longitude: number | null; notes: string | null };
type SpecimenDate = { age_bp: number; error_bp: number | null; is_minimum: number; material: string | null; lab_code: string | null; notes: string | null };
type Reference = { citekey: string; status: string; notes: string | null };

export const behaviours = () => withSlugs(all<Behaviour>("SELECT * FROM behaviour ORDER BY name"), (r) => r.name);
export const techniques = () => withSlugs(all<Technique>("SELECT * FROM technique ORDER BY name"), (r) => r.name);
export const specimens = () => withSlugs(all<Specimen>("SELECT * FROM specimen ORDER BY name COLLATE NOCASE"), (r) => r.name);
export const references = () => withSlugs(all<Reference>("SELECT * FROM reference ORDER BY citekey COLLATE NOCASE"), (r) => r.citekey);

// Group names, alphabetical.
const names = (table: string) => all<{ name: string }>(`SELECT name FROM ${table} ORDER BY name COLLATE NOCASE`).map((r) => r.name);
export const categories = () => names("category");
export const evidenceGroups = () => names("evidence");
export const taxa = () => names("taxon");

export function behaviour(s: string) {
  const b = find(behaviours(), s);
  return { ...b, inferences: inferences("i.behaviour = ?", b.name, "i.citekey, i.id") };
}

export function technique(s: string) {
  const t = find(techniques(), s);
  return {
    ...t,
    inferences: inferences("i.id IN (SELECT inference_id FROM inference_technique WHERE technique = ?)", t.name),
  };
}

export function reference(s: string) {
  const r = find(references(), s);
  return { ...r, inferences: inferences("i.citekey = ?", r.citekey, "i.id") };
}

export function specimen(s: string) {
  const sp = find(specimens(), s);
  return {
    ...sp,
    site: sp.site ? all<Site>("SELECT * FROM site WHERE name = ?", sp.site)[0] : undefined,
    dates: all<SpecimenDate>("SELECT * FROM specimen_date WHERE specimen = ? ORDER BY age_bp", sp.name),
    inferences: inferences("i.id IN (SELECT inference_id FROM inference_specimen WHERE specimen = ?)", sp.name),
  };
}
