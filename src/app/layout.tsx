import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Woolly Mammoth Ethogram",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // The script applies the theme chosen in the footer before the page is drawn, so it doesn't flash.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try { if (localStorage.theme) document.documentElement.dataset.theme = localStorage.theme } catch {}" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
