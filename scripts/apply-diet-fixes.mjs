// Applies diet-fixes.mjs to the published data.js files without a full sync, so no other
// sheet changes come along. Usage: node scripts/apply-diet-fixes.mjs master.csv
import fs from "node:fs";
import path from "node:path";
import { allowedIn, fixText } from "./diet-fixes.mjs";
import { recordsFromCsv } from "./csv.mjs";

const root = path.resolve(import.meta.dirname, "..");
const rows = new Map(
  recordsFromCsv(fs.readFileSync(process.argv[2], "utf8")).map((row) => [row.global_id, row])
);

for (const dir of ["breakfast", "free-from", "gluten-free", "dairy-free", "meat-free", "plant-based", "seafood"]) {
  const file = path.join(root, dir, "data.js");
  const text = fs.readFileSync(file, "utf8");
  const recipes = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1));
  const removed = [];
  const kept = recipes.filter((recipe) => {
    const row = rows.get(recipe.source_id);
    if (!row) throw new Error(`${recipe.source_id} is not in the sheet`);
    if (allowedIn(dir, row)) return true;
    removed.push(recipe.source_id);
    return false;
  });
  kept.forEach(fixText);
  fs.writeFileSync(file, `window.BREAKFAST_DATA = ${JSON.stringify(kept, null, 2)};\n`);
  console.log(`${dir}: ${recipes.length} -> ${kept.length}; removed ${removed.join(" ") || "none"}`);
}
