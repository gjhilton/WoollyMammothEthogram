import Tree from "../Tree";
import { specimens, taxa } from "@/lib/db";

export default function Specimens() {
  const all = specimens();
  return (
    <>
      <h1>Specimens ({all.length})</h1>
      <Tree groups={taxa().filter((t) => all.some((s) => s.taxon === t)).map((t) => ({
        key: t, label: <i>{t}</i>,
        items: all.filter((s) => s.taxon === t).map((s) => ({ key: s.slug, href: `/specimens/${s.slug}`, label: `${s.name} (${s.level})` })),
      }))} />
    </>
  );
}
