// Renders the share preview card assets/og/card.html to assets/og-image.png.
// Run from the project root: node assets/og/render.mjs
// Needs Playwright; the workspace BrowserTests install is used when present.
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const require = createRequire(path.resolve(root, "../../BrowserTests/package.json"));
const { chromium } = require("@playwright/test");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(root, "assets/og/card.html")).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "assets/og-image.png") });
await browser.close();
console.log("assets/og-image.png");
