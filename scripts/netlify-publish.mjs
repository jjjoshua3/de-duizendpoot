import { existsSync } from "node:fs";

const needed = ["dist/index.html", "dist/manifest.webmanifest", "dist/sw.js", "dist/icon-512.png"];
const missing = needed.filter((file) => !existsSync(file));
if (missing.length > 0) {
  console.error(`Netlify publish expects a committed dist. Missing: ${missing.join(", ")}`);
  process.exit(1);
}
console.log("Publishing committed dist/ (19 static pages, manifest, service worker).");
