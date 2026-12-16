import Link from "next/link";
import logo from "../../mammoth.svg";

export default function Home() {
  return (
    <>
      <img src={logo.src} alt="Woolly mammoth" width={400} />
      <h1>Woolly Mammoth Ethogram</h1>
      <ul>
        <li><Link href="/behaviour">Behaviour</Link></li>
        <li><Link href="/evidence">Evidence</Link></li>
        <li><Link href="/references">References</Link></li>
        <li><Link href="/about">About</Link></li>
      </ul>
    </>
  );
}
