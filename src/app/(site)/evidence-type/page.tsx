import Tree from "../Tree";
import { evidenceGroups, techniques } from "@/lib/db";

export default function EvidenceType() {
  const all = techniques();
  return (
    <>
      <h1>Evidence Type ({all.length})</h1>
      <Tree groups={evidenceGroups().map((e) => ({
        key: e, label: e,
        items: all.filter((t) => t.evidence === e).map((t) => ({ key: t.slug, href: `/evidence-type/${t.slug}`, label: t.name })),
      }))} />
    </>
  );
}
