/**
 * Rebuild public/locales/tr/translation.json from English master + tr-by-index.json
 * (parallel array to scripts/unique-en-strings.json, sorted unique English strings).
 */
import fs from "fs";
import { fileURLToPath } from "url";
import pathMod from "path";

const __dirname = pathMod.dirname(fileURLToPath(import.meta.url));
const root = pathMod.join(__dirname, "..");

const englishUnique = JSON.parse(
  fs.readFileSync(pathMod.join(__dirname, "unique-en-strings.json"), "utf8"),
);
const turkishByIndex = JSON.parse(
  fs.readFileSync(pathMod.join(__dirname, "tr-by-index.json"), "utf8"),
);

if (turkishByIndex.length !== englishUnique.length) {
  console.error(
    `tr-by-index length ${turkishByIndex.length} !== unique-en ${englishUnique.length}`,
  );
  process.exit(1);
}

const MAP = new Map(
  englishUnique.map((en, i) => [en, turkishByIndex[i]]),
);

function transform(value) {
  if (typeof value === "string") {
    if (!MAP.has(value)) {
      console.error("Missing map entry for string:", value.slice(0, 80));
      process.exit(1);
    }
    return MAP.get(value);
  }
  if (Array.isArray(value)) {
    return value.map(transform);
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const k of Object.keys(value)) {
      out[k] = transform(value[k]);
    }
    return out;
  }
  return value;
}

const en = JSON.parse(
  fs.readFileSync(pathMod.join(root, "public/locales/en/translation.json"), "utf8"),
);
const tr = transform(en);
fs.writeFileSync(
  pathMod.join(root, "public/locales/tr/translation.json"),
  JSON.stringify(tr, null, 2) + "\n",
);
console.log("Wrote public/locales/tr/translation.json");
