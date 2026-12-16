import Link from "next/link";
import { evidenceGroups, techniques } from "@/lib/db";

export default function Evidence() {
  const all = techniques();
  return (
    <>
      <h1>Evidence</h1>
      <ul>
        {evidenceGroups().map((e) => (
          <li key={e}>
            {e}
            <ul>
              {all.filter((t) => t.evidence === e).map((t) => (
                <li key={t.slug}><Link href={`/evidence/${t.slug}`}>{t.name}</Link></li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
