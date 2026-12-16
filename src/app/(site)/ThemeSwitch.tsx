"use client";
import { useEffect, useState } from "react";
import { css } from "@/styled-system/css";

const themes = ["auto", "light", "dark"];

// Footer switch cycling auto → light → dark. Auto follows the system setting;
// light or dark is saved in the browser and set as data-theme on <html>.
export default function ThemeSwitch() {
  const [theme, setTheme] = useState<string | null>(null);
  useEffect(() => setTheme(localStorage.theme ?? "auto"), []);
  if (!theme) return null;

  function next() {
    const t = themes[(themes.indexOf(theme!) + 1) % themes.length];
    setTheme(t);
    if (t === "auto") {
      localStorage.removeItem("theme");
      delete document.documentElement.dataset.theme;
    } else {
      localStorage.theme = t;
      document.documentElement.dataset.theme = t;
    }
  }

  return (
    <button onClick={next} className={css({ background: "none", border: "none", padding: 0, font: "inherit", color: "inherit", textDecoration: "underline", cursor: "pointer" })}>
      Theme: {theme}
    </button>
  );
}
