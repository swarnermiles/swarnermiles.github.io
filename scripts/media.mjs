import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const legacy = {
  "photos/projects/arch-club/aizo-cam-contour.jpg":
    "643a5cba9b7cb79c9de62e31aad9378302573fdfdd7f56201d6dcfae74eb6bd9",
  "photos/projects/arch-club/aizo-cam-root.jpg":
    "c11afc1ff9abaf084b650bf7ddb4343a6ace92bd1f6a8a9541a8efba09455d7c",
  "photos/projects/arch-club/aizo-cam-simulation.jpg":
    "9c7ebcb64620d9f2b2625a332a4b930dfefe16c0e70c499eab5f89f799934757",
};
for (const { path, sha256 } of JSON.parse(fs.readFileSync("reports/inventory.json"))) {
  if (legacy[path] === sha256) continue;
  assert(/\.(webp|png|svg)$/i.test(path), "Review media type: " + path);
  if (path.endsWith(".webp")) {
    const bytes = fs.readFileSync(path);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", path);
    let pos = 12;
    while (pos + 8 <= bytes.length) {
      const tag = bytes.toString("ascii", pos, pos + 4);
      if (["EXIF", "XMP ", "ICCP"].includes(tag)) console.warn(path, tag);
      const n = bytes.readUInt32LE(pos + 4);
      pos += 8 + n + (n % 2);
    }
    assert.equal(pos, bytes.length, path);
  }
}
for (const f of execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0"))
  assert(!f.startsWith(".image-sources/") && (!/\.(jpg|jpeg|jfif|jpe)$/i.test(f) || legacy[f]), f);
