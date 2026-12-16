import { css } from "@/styled-system/css";
import Nav from "./Nav";
import logo from "../mammoth.svg";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={css({ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid black", paddingBottom: "0.5rem", marginBottom: "1rem" })}>
        <Nav />
        <img src={logo.src} alt="Woolly mammoth" height={60} className={css({ height: "60px", width: "auto" })} />
      </header>
      <main>{children}</main>
      <footer className={css({ borderTop: "1px solid black", paddingTop: "0.5rem", marginTop: "2rem", fontSize: "0.875rem" })}>
        © 2026 Copyright holder. All rights reserved.
      </footer>
    </>
  );
}
