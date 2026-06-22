// Captures full-page screenshots of every route against a running server.
// Usage: node scripts/screenshots.js [outDir] [baseUrl]
//   outDir  defaults to ./screenshots
//   baseUrl defaults to $BASE_URL or http://localhost:3000
const puppeteer = require("puppeteer");
const fs = require("fs");

const OUT = process.argv[2] || "screenshots";
const BASE = process.argv[3] || process.env.BASE_URL || "http://localhost:3000";

const pages = [
  { path: "/", name: "01-home" },
  { path: "/programs", name: "02-programs" },
  { path: "/programs/lose-30", name: "03-program-detail" },
  { path: "/how-it-works", name: "04-how-it-works" },
  { path: "/squads", name: "05-squads" },
  { path: "/dashboard", name: "06-dashboard" },
  { path: "/business", name: "07-business" },
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });

  for (const p of pages) {
    await page.goto(BASE + p.path, { waitUntil: "networkidle0", timeout: 30000 });
    // let any transitions/animations settle
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: `${OUT}/${p.name}.png`, fullPage: true });
    console.log("captured", p.name);
  }

  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
