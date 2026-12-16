import Link from "next/link";
import logo from "../../mammoth.svg";
import Wordmark from "../Wordmark";

export default function Home() {
  return (
    <>
      <img src={logo.src} alt="Woolly mammoth" width={400} />
      <h1>
        <Wordmark />
      </h1>
      <ul>
        <li><Link href="/behaviour">Behaviour</Link></li>
        <li><Link href="/evidence-type">Evidence Type</Link></li>
        <li><Link href="/specimens">Specimens</Link></li>
        <li><Link href="/references">References</Link></li>
        <li><Link href="/about">About</Link></li>
      </ul>
    </>
  );
}
