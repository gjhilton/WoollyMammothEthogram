import Inference from "../../Inference";
import { technique, techniques } from "@/lib/db";

export const dynamicParams = false;
export const generateStaticParams = () => techniques().map((t) => ({ id: t.slug }));

export default async function Technique({ params }: { params: Promise<{ id: string }> }) {
  const t = technique((await params).id);
  return (
    <>
      <h1>{t.name}</h1>
      <p>Evidence type: {t.evidence}</p>
      {t.description && <p>{t.description}</p>}
      <h2>Inferences ({t.inferences.length})</h2>
      {t.inferences.map((i) => <Inference key={i.id} i={i} on="evidence" />)}
    </>
  );
}
