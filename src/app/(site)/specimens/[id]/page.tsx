import Inference from "../../Inference";
import { specimen, specimens } from "@/lib/db";

export const dynamicParams = false;
export const generateStaticParams = () => specimens().map((s) => ({ id: s.slug }));

export default async function Specimen({ params }: { params: Promise<{ id: string }> }) {
  const s = specimen((await params).id);
  const site = s.site;
  const fields: [string, React.ReactNode][] = [
    ["Taxon", <i key="t">{s.taxon}</i>],
    ["Level", s.level],
    ["Sex", s.sex],
    ["Age class", s.age_class],
    ["Catalogue number", s.catalogue_number],
    ["Institution", s.institution],
    ["Site", site && [site.name, site.region, site.country].filter(Boolean).join(", ")],
    ["Coordinates", site?.latitude != null && site.longitude != null && `${site.latitude}, ${site.longitude}`],
    ["Site notes", site?.notes],
    ["Notes", s.notes],
  ];
  return (
    <>
      <h1>{s.name}</h1>
      <ul>
        {fields.filter(([, v]) => v).map(([k, v]) => <li key={k}>{k}: {v}</li>)}
      </ul>
      {s.dates.length > 0 && (
        <>
          <h2>Dates (radiocarbon years BP)</h2>
          <ul>
            {s.dates.map((d, n) => (
              <li key={n}>
                {d.is_minimum ? ">" : ""}{d.age_bp}{d.error_bp && ` ± ${d.error_bp}`}
                {[d.material, d.lab_code, d.notes].filter(Boolean).map((x) => `; ${x}`)}
              </li>
            ))}
          </ul>
        </>
      )}
      <h2>Inferences ({s.inferences.length})</h2>
      {s.inferences.map((i) => <Inference key={i.id} i={i} on="specimen" />)}
    </>
  );
}
