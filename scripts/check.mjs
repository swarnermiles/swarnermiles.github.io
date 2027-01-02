import fs from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { parse } from "yaml";

const read = (p) => fs.readFileSync(p, "utf8");

const root = "photos";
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
    assert(paths.has(path), "Missing or wrong case: " + path);
    used.add(path);
  } else if (v && typeof v === "object") Object.values(v).forEach(inspect);
}
let routes;
{
  routes = ["/", "/projects/", "/404.html"];
  for (const f of fs.readdirSync("_projects").filter((f) => f.endsWith(".md"))) {
    const p = parse(read("_projects/" + f).split(/^---\s*$/m)[1]);
    for (const k of ["title", "summary", "slug", "permalink", "thumbnail", "gallery_order"])
      assert(p[k], f + " missing " + k);
    unique(p.permalink);
    assert(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(p.published_at) &&
        Number.isFinite(Date.parse(p.published_at)),
      f + " invalid publication time"
    );
    unique(p.published_at + "#" + p.gallery_order);
    inspect(p);
    routes.push(p.permalink);
  }
}
for (const f of ["index.html", "projects/index.html"])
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
