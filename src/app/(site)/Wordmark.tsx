import { css } from "@/styled-system/css";

// The site's name as a three-line type block: in the top bar, and as the home page title.
export default function Wordmark() {
  return (
    <span className={css({ display: "block", lineHeight: 1.05, fontWeight: "normal" })}>
      <i>Mammuthus primigenius</i>
      <br />
      <span className={css({ fontVariantCaps: "all-small-caps", letterSpacing: "0.05em", fontSize: "1.2em" })}>
        <b>Woolly Mammoth</b>
        <br />
        Ethogram
      </span>
    </span>
  );
}
