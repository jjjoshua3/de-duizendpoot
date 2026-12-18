import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";

const html = `<!doctype html><meta charset="utf-8"><style>
  html,body{margin:0;background:#005a5f}
  svg{width:100vw;height:100vh;display:block}
</style>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#005a5f"/>
  <path d="M5 18c3.2-4 5.2-4 8.2 0s5 4 8.2 0 5-4 8 0" fill="none" stroke="#00bed2" stroke-width="1.7" stroke-linecap="round"/>
  <circle cx="6.2" cy="17.2" r="1.5" fill="#e5eeef"/>
  <circle cx="14.2" cy="14.6" r="1.15" fill="#e5eeef"/>
  <circle cx="22.2" cy="18.2" r="1.15" fill="#e5eeef"/>
  <circle cx="28" cy="16.4" r="1.05" fill="#e5eeef"/>
  <path d="M6 19.2v3.4M11 16.2v3.6M16 18.4v3.4M21 15.6v3.6M26 17.6v3.2" fill="none" stroke="#e5eeef" stroke-width="1.1" stroke-linecap="round"/>
</svg>`;

const maskable = html.replace('viewBox="0 0 32 32"', 'viewBox="-6 -6 44 44"');
const browser = await chromium.launch();
const page = await browser.newPage();

async function shot(markup, size, file) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(markup);
  const png = await page.screenshot({ type: "png" });
  await writeFile(file, png);
}

await shot(html, 192, "/workspace/public/icon-192.png");
await shot(html, 512, "/workspace/public/icon-512.png");
await shot(maskable, 512, "/workspace/public/icon-512-maskable.png");
await browser.close();
console.log("icons written");
