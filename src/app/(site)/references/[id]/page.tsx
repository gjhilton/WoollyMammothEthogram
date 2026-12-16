import Citation from "../../Citation";
import Inference from "../../Inference";
import { reference, references } from "@/lib/db";
import { bib } from "@/lib/bib";

export const dynamicParams = false;
export const generateStaticParams = () => references().map((r) => ({ id: r.slug }));

export default async function Reference({ params }: { params: Promise<{ id: string }> }) {
  const r = reference((await params).id);
  return (
    <>
      <h1>{r.citekey}</h1>
      <p><Citation b={bib(r.citekey)} citekey={r.citekey} /></p>
      <p>
        Status: {r.status}
        {r.notes && <><br />Notes: {r.notes}</>}
      </p>
      <h2>Inferences ({r.inferences.length})</h2>
      {r.inferences.map((i) => <Inference key={i.id} i={i} on="reference" />)}
    </>
  );
}
