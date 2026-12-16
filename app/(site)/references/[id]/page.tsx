import Inference from "../../Inference";
import { reference, references } from "@/lib/db";
import { bib } from "@/lib/bib";

export const dynamicParams = false;
export const generateStaticParams = () => references().map((r) => ({ id: r.slug }));

export default async function Reference({ params }: { params: Promise<{ id: string }> }) {
  const r = reference((await params).id);
  const b = bib(r.citekey);
  const link = b?.doi ? `https://doi.org/${b.doi}` : b?.url;
  return (
    <>
      <h1>{r.citekey}</h1>
      {b ? (
        <p>
          {b.authors} ({b.year}). {b.title}. <i>{b.container}</i>
          {b.volume && ` ${b.volume}`}
          {b.pages && `: ${b.pages}`}.
          {link && <><br /><a href={link}>{link}</a></>}
        </p>
      ) : (
        <p>Not in the bibliography export.</p>
      )}
      <p>
        Status: {r.status}
        {r.notes && <><br />Notes: {r.notes}</>}
      </p>
      <h2>Inferences ({r.inferences.length})</h2>
      {r.inferences.map((i) => <Inference key={i.id} i={i} on="reference" />)}
    </>
  );
}
