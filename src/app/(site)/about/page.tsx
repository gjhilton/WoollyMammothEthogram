import { readFileSync } from "node:fs";
import { marked } from "marked";

// The text lives in content/about.md.
export default function About() {
  const html = marked.parse(readFileSync("content/about.md", "utf8"), { async: false });
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
