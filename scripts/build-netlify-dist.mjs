import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const staticDir = join(root, ".vercel/output/static");
const origin = "http://127.0.0.1:8081";

const routes = [
  "/",
  "/over",
  "/begeleiding",
  "/financieel",
  "/budgetcoaching",
  "/bewindvoering",
  "/mentorschap",
  "/extra-geld-aanvragen",
  "/werkwijze",
  "/werkwijze/aanmelding",
  "/werkwijze/intake",
  "/werkwijze/opstart",
  "/werkwijze/begeleiding",
  "/werkwijze/evaluatie",
  "/levensgebieden",
  "/downloads",
  "/gemeenten",
  "/contact",
  "/klachten",
];

function startPreview() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["scripts/preview.mjs", "restart"], {
      cwd: root,
      stdio: "inherit",
    });
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`preview exit ${code}`))));
  });
}

function preferOwnManifest(html) {
  const own = '<link rel="manifest" href="/manifest.webmanifest">';
  let next = html.replace(
    /<link rel="manifest" href="\/__grok\/manifest\.webmanifest">/g,
    own,
  );
  const first = next.indexOf(own);
  if (first !== -1) {
    const head = next.slice(0, first + own.length);
    const tail = next.slice(first + own.length).replaceAll(own, "");
    next = head + tail;
  }
  if (!next.includes('href="/manifest.webmanifest"')) {
    next = next.replace("</head>", `${own}</head>`);
  }
  return next;
}

await startPreview();
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(staticDir, dist, { recursive: true });

for (const route of routes) {
  const response = await fetch(origin + route);
  if (!response.ok) throw new Error(`${route} → ${response.status}`);
  const html = preferOwnManifest(await response.text());
  const file = route === "/" ? join(dist, "index.html") : join(dist, route.slice(1), "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const redirects = `/*    /index.html   200
`;
await writeFile(join(dist, "_redirects"), redirects);

const headers = `/*
  X-Frame-Options: SAMEORIGIN

/manifest.webmanifest
  Content-Type: application/manifest+json

/sw.js
  Cache-Control: no-cache
`;
await writeFile(join(dist, "_headers"), headers);

const manifest = await readFile(join(dist, "manifest.webmanifest"), "utf8");
if (!manifest.includes("De Duizendpoot")) throw new Error("manifest missing from dist");
console.log(`dist ready: ${routes.length} pages`);
