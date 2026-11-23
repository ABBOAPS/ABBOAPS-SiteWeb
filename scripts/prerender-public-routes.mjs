import { mkdir, readFile, writeFile } from "node:fs/promises";

// These routes have stable public pages and can be reached directly by crawlers.
// Tokenized NFC URLs and verifier/demo screens are intentionally excluded.
const routes = [
  "chi-siamo",
  "team",
  "documenti",
  "archivio/bilanci",
  "sostienici",
  "contatti",
  "notizie",
  "privacy-policy",
  "termini-e-condizioni",
  "cookie-policy",
  "trasparenza-ia",
  "ambassador",
  "link",
  "docs",
  "landing/consapevolezza-docenti",
  "landing/consapevolezza-istituti",
  "landing/consapevolezza-ragazzi",
  "landing/lego-docenti",
  "landing/lego-istituti",
  "landing/lego-ragazzi",
  "landing/minecraft-docenti",
  "landing/minecraft-istituti",
  "landing/minecraft-ragazzi",
];

const rootIndex = await readFile("dist/index.html", "utf8");

for (const route of routes) {
  const depth = route.split("/").length;
  const relativeRoot = "../".repeat(depth);
  const html = rootIndex.replace(/(href|src)="\.\//g, `$1="${relativeRoot}`);
  const outputDirectory = `dist/${route}`;
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(`${outputDirectory}/index.html`, html, "utf8");
}

console.log(`Prerendered ${routes.length} public route entries.`);
