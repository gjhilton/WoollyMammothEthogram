import Link from "next/link";
import { behaviours } from "@/lib/db";

export default function Behaviours() {
  return (
    <>
      <h1>Behaviour</h1>
      <ul>
        {behaviours().map((b) => (
          <li key={b.slug}><Link href={`/behaviour/${b.slug}`}>{b.name}</Link></li>
        ))}
      </ul>
    </>
  );
}
