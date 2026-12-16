import Link from "next/link";
import { techniques } from "@/lib/db";

export default function Evidence() {
  return (
    <>
      <h1>Evidence</h1>
      <ul>
        {techniques().map((t) => (
          <li key={t.slug}><Link href={`/evidence/${t.slug}`}>{t.name}</Link> ({t.evidence})</li>
        ))}
      </ul>
    </>
  );
}
