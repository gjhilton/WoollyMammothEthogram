"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { css } from "@/styled-system/css";

const sections = [
  ["/behaviour", "Behaviour"],
  ["/evidence-type", "Evidence Type"],
  ["/specimens", "Specimens"],
  ["/references", "References"],
  ["/about", "About"],
];

// The sections; the current one is bold black (still a link back to its list).
export default function Nav() {
  const path = usePathname();
  return (
    <nav className={css({ display: "flex", gap: "1.5rem" })}>
      {sections.map(([href, label]) =>
        path === href || path.startsWith(href + "/") ? (
          <Link key={href} href={href} aria-current="page" className={css({ color: "black", fontWeight: "bold", textDecoration: "none" })}>
            {label}
          </Link>
        ) : (
          <Link key={href} href={href}>{label}</Link>
        ),
      )}
    </nav>
  );
}
