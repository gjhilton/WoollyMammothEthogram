import Inference from "../../Inference";
import { behaviour, behaviours } from "@/lib/db";

export const dynamicParams = false;
export const generateStaticParams = () => behaviours().map((b) => ({ id: b.slug }));

export default async function Behaviour({ params }: { params: Promise<{ id: string }> }) {
  const b = behaviour((await params).id);
  return (
    <>
      <h1>{b.name}</h1>
      <p>
        Category: {b.category}
        {b.sex && <><br />Sex: {b.sex}</>}
        {b.age_class && <><br />Age class: {b.age_class}</>}
      </p>
      {b.description && <p>{b.description}</p>}
      <h2>Inferences ({b.inferences.length})</h2>
      {b.inferences.map((i) => <Inference key={i.id} i={i} on="behaviour" />)}
    </>
  );
}
