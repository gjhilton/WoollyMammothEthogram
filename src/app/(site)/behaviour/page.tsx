import Tree from "../Tree";
import { behaviours, categories } from "@/lib/db";

export default function Behaviours() {
  const all = behaviours();
  return (
    <>
      <h1>Behaviour ({all.length})</h1>
      <Tree groups={categories().map((c) => ({
        key: c, label: c,
        items: all.filter((b) => b.category === c).map((b) => ({ key: b.slug, href: `/behaviour/${b.slug}`, label: b.name })),
      }))} />
    </>
  );
}
