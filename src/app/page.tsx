import { css } from "@/styled-system/css";
import logo from "./mammoth.svg";

export default function ComingSoon() {
  return <img src={logo.src} alt="Woolly mammoth" width={400} className={css({ margin: "2rem", _phone: { margin: "1rem" } })} />;
}
