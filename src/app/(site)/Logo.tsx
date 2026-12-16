"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { css } from "@/styled-system/css";
import Wordmark from "./Wordmark";
import logo from "../mammoths.svg";

// The logo in the top bar, linking home. Left out on the home page, which has its own.
export default function Logo() {
  if (usePathname() === "/home") return null;
  return (
    <Link href="/home" className={css({ display: "flex", alignItems: "center", gap: "0.75rem", color: "inherit", textDecoration: "none" })}>
      <Wordmark />
      <img src={logo.src} alt="" height={100} className={css({ height: "100px", width: "auto", _phone: { height: "70px" } })} />
    </Link>
  );
}
