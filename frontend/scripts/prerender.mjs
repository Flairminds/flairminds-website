// Postbuild step: crawls the built SPA with headless Chrome and writes a static
// HTML snapshot per public route into dist/, so crawlers that don't execute JS
// (search engines, AI bots) get real content instead of an empty shell.
// The client bundle still loads and re-renders normally for real visitors.
import { preview } from "vite";
import puppeteer from "puppeteer";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { routes } from "./routes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

async function main() {
  const server = await preview({
    root: rootDir,
    preview: { port: 4173, strictPort: false, host: "127.0.0.1" },
  });
  const baseUrl = server.resolvedUrls.local[0].replace(/\/$/, "");
  const baseOrigin = new URL(baseUrl).origin;

  // On Vercel's build image Puppeteer's own Chrome download is unreliable and
  // system libs are missing, so use the serverless-friendly Chromium build.
  let launchOptions = {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  };
  if (process.env.VERCEL) {
    const { default: chromium } = await import("@sparticuz/chromium");
    launchOptions = {
      headless: "shell",
      args: chromium.args,
      executablePath: await chromium.executablePath(),
    };
  }
  const browser = await puppeteer.launch(launchOptions);
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  // Block third-party analytics/tracking calls (xhr/fetch/beacon) so the crawl
  // doesn't send fake pageviews/session recordings. Deliberately narrow: Chrome
  // routes <link rel=modulepreload>/stylesheet preloads through a separate
  // preload scanner that misbehaves when interception touches it, so those
  // (and scripts, documents, images, fonts) always pass through untouched
  // regardless of origin.
  const blockedTypes = new Set(["xhr", "fetch", "other", "ping"]);
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const isThirdParty = !req.url().startsWith(baseOrigin);
    if (isThirdParty && blockedTypes.has(req.resourceType())) {
      req.abort();
    } else {
      req.continue();
    }
  });

  let count = 0;
  const failed = [];

  async function renderRoute(route) {
    const url = baseOrigin + route;
    // networkidle2 tolerates a couple of long-lived connections (analytics,
    // three.js assets) that would keep networkidle0 from ever settling.
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    // small buffer for any post-idle React effects (e.g. react-helmet title/meta)
    await new Promise((resolve) => setTimeout(resolve, 300));

    const rootLength = await page.evaluate(
      () => document.getElementById("root")?.innerHTML.length ?? 0,
    );
    if (rootLength < 500) {
      throw new Error(
        `#root only has ${rootLength} chars of markup — page likely crashed or never mounted`,
      );
    }

    const html = await page.evaluate(
      () => "<!DOCTYPE html>\n" + document.documentElement.outerHTML,
    );

    // Flat "<route>.html" files, not "<route>/index.html": Azure Static Web
    // Apps (and vite preview locally) only auto-resolve extensionless URLs
    // to a sibling ".html" file, not to a subdirectory's index.html. Every
    // internal link/canonical on this site omits the trailing slash, so a
    // directory-based layout would silently miss the navigationFallback
    // rewrite and serve the generic shell instead of the prerendered page.
    const outPath =
      route === "/" ? path.join(distDir, "index.html") : path.join(distDir, `${route}.html`);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, html, "utf-8");
  }

  for (const route of routes) {
    let lastErr;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        await renderRoute(route);
        count += 1;
        console.log(`prerendered ${route}`);
        lastErr = null;
        break;
      } catch (err) {
        lastErr = err;
        console.warn(`attempt ${attempt} failed for ${route}: ${err.message}`);
      }
    }
    if (lastErr) {
      failed.push(route);
      console.error(`FAILED to prerender ${route}:`, lastErr.message);
    }
  }

  await browser.close();
  await server.httpServer.close();
  console.log(`Done. Prerendered ${count}/${routes.length} routes into dist/.`);
  if (failed.length) {
    // A route that isn't prerendered still works: it falls back to the SPA
    // shell. On Vercel don't fail the whole deploy over that; elsewhere keep
    // the strict exit code so local/CI runs notice.
    console.warn(`Not prerendered (served as SPA shell): ${failed.join(", ")}`);
    if (!process.env.VERCEL) process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
