"use client";
import { useState } from "react";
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
// On desktop: a row as tall as the logo, so the bar is the same height on the home page, which has no logo.
// On phones: hidden behind a ☰ button, opening as a list below the bar.
export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Menu"
        className={css({ display: "none", _phone: { display: "block", marginLeft: "auto", height: "70px", fontSize: "1.75rem", cursor: "pointer" } })}
      >
        {open ? "✕" : "☰"}
      </button>
      <nav
        data-open={open}
        className={css({
          display: "flex", alignItems: "center", gap: "1.5rem", minHeight: "100px", marginLeft: "auto",
          _phone: { width: "100%", minHeight: "auto", flexDirection: "column", alignItems: "flex-start", gap: "0.5rem", paddingTop: "0.5rem", "&[data-open=false]": { display: "none" } },
        })}
      >
        {sections.map(([href, label]) =>
          path === href || path.startsWith(href + "/") ? (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current="page" className={css({ color: "inherit", fontWeight: "bold", textDecoration: "none" })}>
              {label}
            </Link>
          ) : (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ),
        )}
      </nav>
    </>
  );
}
