import Link from "next/link";
import { css } from "@/styled-system/css";

const capitalStyle = { "&::first-letter": { textTransform: "uppercase" } } as const;
const capital = css(capitalStyle);

type Item = { key: string; href: string; label: React.ReactNode };
type Group = { key: string; label: React.ReactNode; items: Item[] };

// Two-level list: group headings (bold, subtitle size, no bullet or indent), each over a bulleted list of links.
// Headings and items always start with a capital, whatever the case in the data.
export default function Tree({ groups }: { groups: Group[] }) {
  return (
    <ul className={css({ listStyleType: "none", paddingLeft: 0 })}>
      {groups.map((g) => (
        <li key={g.key} className={css({ breakInside: "auto" })}>
          <h2 className={capital}>{g.label} ({g.items.length})</h2>
          <ul className={css({ "& > li": capitalStyle })}>
            {g.items.map((i) => <li key={i.key}><Link href={i.href}>{i.label}</Link></li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}
