import fs from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { parse } from "yaml";
import vm from "node:vm";
const read = (p) => fs.readFileSync(p, "utf8");
const jekyll = fs.existsSync("_projects");
const root = jekyll ? "photos" : "assets/images";
const files = fs
  .readdirSync(root, { recursive: true })
  .map((f) => root + "/" + f.replaceAll("\\", "/"))
  .filter((f) => fs.statSync(f).isFile() && !f.endsWith(".gitkeep"));
const seen = new Map(),
  used = new Set(),
  orders = new Set();
const unique = (v) => {
  assert(v && !orders.has(v), "Missing or duplicate " + v);
  orders.add(v);
};
const paths = new Set(files);
function inspect(v) {
  if (typeof v === "string" && /^(\/?photos\/|assets\/images\/)/.test(v) && !v.endsWith("/")) {
    const path = v.replace(/^\//, "");
    if (path === "assets/images/education/healdsburg-high-logo.svg" && !paths.has(path))
      return console.warn("Existing missing school logo", path);
    assert(paths.has(path), "Missing or wrong case: " + path);
    used.add(path);
  } else if (v && typeof v === "object") Object.values(v).forEach(inspect);
}
let routes;
if (jekyll) {
  routes = ["/", "/projects/", "/404.html"];
  for (const f of fs.readdirSync("_projects").filter((f) => f.endsWith(".md"))) {
    const p = parse(read("_projects/" + f).split(/^---\s*$/m)[1]);
    for (const k of ["title", "summary", "slug", "permalink", "thumbnail", "gallery_order"])
      assert(p[k], f + " missing " + k);
    unique(p.permalink);
    unique(p.gallery_order);
    inspect(p);
    routes.push(p.permalink);
  }
} else {
  const window = {};
  for (const [, file] of read("index.html").matchAll(
    /<script src="(assets\/(?:data\/[^"]+|js\/(?:projects|catalog))\.js)"/g
  ))
    vm.runInNewContext(read(file), { window }, { timeout: 1000 });
  assert(window.PORTFOLIO_PROJECTS.length);
  routes = ["/", "/project.html?id=unknown"];
  for (const p of window.PORTFOLIO_PROJECTS) {
    unique(p.id);
    for (const k of ["title", "category", "status", "cardSummary", "tags", "gallery"])
      assert(p[k], p.id + " missing " + k);
    routes.push("/project.html?id=" + p.id);
  }
  inspect(window);
}
for (const f of ["index.html", ...(jekyll ? ["projects/index.html"] : ["project.html"])])
  for (const [, path] of read(f).matchAll(/(?:src|href)="([^"]+)"/g)) inspect(path);
const inventory = files.map((path) => {
  const bytes = fs.readFileSync(path),
    hash = createHash("sha256").update(bytes).digest("hex");
  const duplicateOf = seen.get(hash);
  if (!duplicateOf) seen.set(hash, path);
  return { path, bytes: bytes.length, sha256: hash, duplicateOf, reviewReference: !used.has(path) };
});
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/inventory.json", JSON.stringify(inventory, null, 2));
fs.writeFileSync("reports/routes.json", JSON.stringify(routes));
console.log(
  routes.length,
  "routes;",
  inventory.length,
  "assets;",
  inventory.length - seen.size,
  "exact duplicates;",
  inventory.filter((x) => x.reviewReference).length,
  "references to review"
);
