import { css } from "@/styled-system/css";
import Nav from "./Nav";
import Logo from "./Logo";
import ThemeSwitch from "./ThemeSwitch";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={css({ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid", margin: "1rem 2rem", paddingBottom: "0.5rem", _phone: { flexWrap: "wrap", margin: "1rem" } })}>
        <Logo />
        <Nav />
      </header>
      <main className={css({ columnWidth: "22rem", columnGap: "3rem", padding: "0 2rem", _phone: { padding: "0 1rem" } })}>{children}</main>
      <footer className={css({ display: "flex", justifyContent: "space-between", gap: "1rem", borderTop: "1px solid", margin: "2rem 2rem 1rem", paddingTop: "0.5rem", fontSize: "0.875rem", _phone: { margin: "2rem 1rem 1rem" } })}>
        <span>© 2026 Copyright holder. All rights reserved.</span>
        <ThemeSwitch />
      </footer>
    </>
  );
}
