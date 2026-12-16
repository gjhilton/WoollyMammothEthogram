import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  basePath: process.env.BASE_PATH ?? "/WoollyMammothEthogram",
  serverExternalPackages: ["@retorquere/bibtex-parser"],
};

export default config;
