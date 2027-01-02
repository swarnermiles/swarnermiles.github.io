import fs from "node:fs";
import path from "node:path";

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { chromium, firefox, webkit } from "playwright";
const routes = JSON.parse(fs.readFileSync("reports/routes.json"));

const dir = "_site";
const engine = process.env.ENGINE || "chromium";
const browser = await { chromium, firefox, webkit }[engine].launch({
  channel: process.env.CHANNEL,
  args:
    engine === "chromium"
      ? [
          "--disable-gpu",
          "--disable-partial-raster",
          "--run-all-compositor-stages-before-draw",
          "--disable-checker-imaging",
        ]
      : [],
});
const errors = [],
  audit = [],
  hashes = {};
const sizes = process.env.SMOKE
  ? [
      [390, 844],
      [1366, 768],
    ]
  : [
      [375, 812],
      [390, 844],
      [768, 1024],
      [1366, 768],
      [1920, 1080],
      [2560, 1440],
    ];
async function capture(root, reference) {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.route(/^https?:/, (route) => {
    const u = new URL(route.request().url());
    if (u.origin !== "http://portfolio.test") return route.abort();
    const name = decodeURIComponent(u.pathname);
    const file = path.resolve(root, "." + name + (name.endsWith("/") ? "index.html" : ""));
    if (!file.startsWith(path.resolve(root) + path.sep) || !fs.existsSync(file))
      return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ path: file });
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.setDefaultTimeout(6000);
  for (const url of routes) {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("http://portfolio.test" + url);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          i.decoding = "sync";
          return i.decode();
        })
      );
    });
    {
      assert(await page.locator("main h1").count(), url);
      const links = await page
        .locator("a[href],img[src],source[src],script[src],link[href]")
        .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href") || n.getAttribute("src")));
      for (const href of links.filter((x) => x && !/^(?:[a-z]+:|\/\/)/i.test(x))) {
        const u = new URL(href, "https://local" + url);
        const file = decodeURIComponent(u.pathname);
        if (!fs.existsSync(path.join(root, file))) errors.push(url + " missing " + file);
        if (u.searchParams.has("id") && !routes.includes(u.pathname + u.search)) errors.push(href);
        if (
          u.hash &&
          u.pathname === url.split("?")[0] &&
          !(await page.evaluate((id) => !!document.getElementById(id), u.hash.slice(1)))
        )
          errors.push(url + " " + href);
      }
      if (engine === "chromium") {
        await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
        const violations = await page.evaluate(async () =>
          (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] })).violations.map(
            (v) => [v.id, v.impact, v.nodes.length]
          )
        );
        if (!reference) audit.push({ url, violations });
      }
    }
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      for (const theme of ["dark"]) {
        await page.evaluate(async () => {
          await Promise.all(
            [...document.images]
              .filter((i) => i.getBoundingClientRect().top < innerHeight)
              .map((i) => i.decode().catch(() => {}))
          );
        });
        await page.evaluate(
          () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))
        );
        const key = [url, width, theme].join(" ");
        let hash;
        let stable = 0;
        for (let sample = 0; sample < 12; sample++) {
          await page.waitForTimeout(100);
          const pixels = await page.screenshot({ animations: "disabled", timeout: 10000 });
          const current = createHash("sha256").update(pixels).digest("hex");
          stable = current === hash ? stable + 1 : 0;
          hash = current;
          if (stable >= 2) {
            if (process.env.DEBUG_VIEWS)
              fs.writeFileSync(
                "reports/" + (reference ? "a" : "b") + key.replace(/[^a-z0-9]/gi, "_") + ".png",
                pixels
              );
            break;
          }
        }
        if (stable < 2) errors.push("unstable " + key);
        if (!reference && hashes[key] && hashes[key] !== hash)
          errors.push("visual difference " + key);
        hashes[key] = hash;
      }
    }
  }
  await page.close();
}
try {
  if (process.env.REFERENCE) await capture(process.env.REFERENCE, true);
  await capture(dir, false);
  fs.writeFileSync(
    "reports/" + engine + ".json",
    JSON.stringify({ hashes, audit, errors }, null, 2)
  );
  console.log(
    engine,
    browser.version(),
    Object.keys(hashes).length,
    "views;",
    audit.flatMap((a) => a.violations).length,
    "accessibility findings;",
    errors.length,
    "errors"
  );
  if (errors.length) throw Error(errors.slice(0, 12).join("\n"));
} finally {
  await browser.close();
}
