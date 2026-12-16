import Link from "next/link";
import { slug, type Inference as Row } from "@/lib/db";

// One inference. `on` names the page it appears on, so it doesn't link to itself.
export default function Inference({ i, on }: { i: Row; on: "behaviour" | "evidence" | "reference" | "specimen" }) {
  return (
    <section>
      <p>
        {on !== "behaviour" && <><Link href={`/behaviour/${slug(i.behaviour)}`}>{i.behaviour}</Link>: </>}
        {i.claim}
        {i.disputed ? " [disputed]" : ""}
        {i.inferred_by === "gjh" ? " [gjh]" : ""}
      </p>
      {i.quote && <blockquote>{i.quote}</blockquote>}
      <ul>
        {on !== "reference" && (
          <li>
            Source:{" "}
            {i.citekey ? <Link href={`/references/${slug(i.citekey)}`}>{i.citekey}</Link> : "none"}
            {i.page && `, ${i.page}`}
          </li>
        )}
        {on === "reference" && i.page && <li>Page: {i.page}</li>}
        <li>
          Techniques:{" "}
          {i.techniques.map((t, n) => (
            <span key={t}>{n > 0 && ", "}<Link href={`/evidence-type/${slug(t)}`}>{t}</Link></span>
          ))}
        </li>
        {i.specimens.length > 0 && (
          <li>
            Specimens:{" "}
            {i.specimens.map((s, n) => (
              <span key={s}>{n > 0 && ", "}<Link href={`/specimens/${slug(s)}`}>{s}</Link></span>
            ))}
          </li>
        )}
        {i.notes && <li>Notes: {i.notes}</li>}
      </ul>
    </section>
  );
}
