import Link from "next/link";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav><Link href="/home">Home</Link></nav>
      <main>{children}</main>
    </>
  );
}
