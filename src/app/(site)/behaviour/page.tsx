import Link from "next/link";
import { behaviours, categories } from "@/lib/db";

export default function Behaviours() {
  const all = behaviours();
  return (
    <>
      <h1>Behaviour</h1>
      <ul>
        {categories().map((c) => (
          <li key={c}>
            {c}
            <ul>
              {all.filter((b) => b.category === c).map((b) => (
                <li key={b.slug}><Link href={`/behaviour/${b.slug}`}>{b.name}</Link></li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
