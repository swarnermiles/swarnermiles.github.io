import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { chromium, firefox, webkit } from "playwright";
const routes = JSON.parse(fs.readFileSync("reports/routes.json"));
const personal = fs.existsSync("_projects");
const dir = personal ? "_site" : ".";
const engine = process.env.ENGINE || "chromium";
const browser = await { chromium, firefox, webkit }[engine].launch({
  channel: process.env.CHANNEL,
  args: engine === "chromium" ? ["--disable-gpu"] : [],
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
function local(root, url) {
  const [name, query] = url.split("?");
  return (
    pathToFileURL(path.resolve(root, "." + name + (name.endsWith("/") ? "index.html" : ""))).href +
    (query ? "?" + query : "")
  );
}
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
    await page.goto(personal ? "http://portfolio.test" + url : local(root, url));
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode().catch(() => {});
        })
      );
    });
    {
      if (personal) assert(await page.locator("main h1").count(), url);
      const links = await page
        .locator("a[href],img[src],source[src],script[src],link[href]")
        .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href") || n.getAttribute("src")));
      for (const href of links.filter((x) => x && !/^(?:[a-z]+:|\/\/)/i.test(x))) {
        const u = new URL(href, "https://local" + url);
        const file = decodeURIComponent(u.pathname);
        if (
          file !== "/assets/images/education/healdsburg-high-logo.svg" &&
          !fs.existsSync(path.join(root, file))
        )
          errors.push(url + " missing " + file);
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
      for (const theme of personal ? ["dark"] : ["light", "dark"]) {
        if (!personal)
          await page.evaluate((t) => {
            if (document.documentElement.dataset.theme !== t)
              document.querySelector(".theme-toggle").click();
            if (document.documentElement.dataset.theme !== t) throw Error("theme");
          }, theme);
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
        const hash = createHash("sha256")
          .update(
            await page.screenshot({
              path: process.env.DEBUG_VIEWS
                ? "reports/" + (reference ? "a" : "b") + key.replace(/[^a-z0-9]/gi, "_") + ".png"
                : undefined,
              animations: "disabled",
              timeout: 10000,
            })
          )
          .digest("hex");
        if (!reference && hashes[key] && hashes[key] !== hash)
          errors.push("visual difference " + key);
        hashes[key] = hash;
      }
    }
    if (!personal) {
      const video = page.locator("video");
      if (await video.count())
        assert(
          await video.evaluate((v) => v.controls && v.muted && !!v.querySelector("source[src]"))
        );
      const gallery = page.locator(".gallery-open").first();
      if (await gallery.count()) {
        await gallery.focus();
        await page.keyboard.press("Enter");
        assert(await page.locator("dialog[open]").count());
        await page.keyboard.press("Escape");
      }
      if (url === "/") {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.locator(".menu-toggle").click();
        assert(await page.locator("#primary-nav.is-open").count());
        for (const f of await page.locator("[data-filter]").all()) {
          await f.evaluate((n) => n.click());
          assert.equal(await f.getAttribute("aria-pressed"), "true");
        }
        assert(fs.existsSync("assets/documents/resume.pdf"));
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
