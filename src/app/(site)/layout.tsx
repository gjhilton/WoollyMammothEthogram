import Link from "next/link";
import { css } from "@/styled-system/css";
import Nav from "./Nav";
import logo from "../mammoth.svg";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={css({ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid black", margin: "1rem 2rem", paddingBottom: "0.5rem" })}>
        <Nav />
        <Link href="/home">
          <img src={logo.src} alt="Woolly Mammoth Ethogram home" height={60} className={css({ height: "60px", width: "auto" })} />
        </Link>
      </header>
      <main className={css({ maxWidth: "54rem", padding: "0 2rem" })}>{children}</main>
      <footer className={css({ borderTop: "1px solid black", margin: "2rem 2rem 1rem", paddingTop: "0.5rem", fontSize: "0.875rem" })}>
        © 2026 Copyright holder. All rights reserved.
      </footer>
    </>
  );
}
