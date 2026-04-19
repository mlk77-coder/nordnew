/**
 * Merges scripts/tr-chunk-*.json (arrays of Turkish strings in order of scripts/unique-en-strings.json)
 * and writes scripts/tr-by-index.json
 */
import fs from "fs";
import { fileURLToPath } from "url";
import pathMod from "path";

const __dirname = pathMod.dirname(fileURLToPath(import.meta.url));
const dir = __dirname;
const chunks = [];
for (let i = 1; i <= 8; i++) {
  const p = pathMod.join(dir, `tr-chunk-${String(i).padStart(2, "0")}.json`);
  if (!fs.existsSync(p)) {
    console.error("Missing", p);
    process.exit(1);
  }
  const arr = JSON.parse(fs.readFileSync(p, "utf8"));
  if (!Array.isArray(arr)) {
    console.error("Not array", p);
    process.exit(1);
  }
  chunks.push(...arr);
}
const expected = JSON.parse(
  fs.readFileSync(pathMod.join(dir, "unique-en-strings.json"), "utf8"),
).length;
if (chunks.length !== expected) {
  console.error(`Merged length ${chunks.length} !== unique-en ${expected}`);
  process.exit(1);
}
fs.writeFileSync(
  pathMod.join(dir, "tr-by-index.json"),
  JSON.stringify(chunks, null, 2) + "\n",
);
console.log("Wrote tr-by-index.json", chunks.length);
