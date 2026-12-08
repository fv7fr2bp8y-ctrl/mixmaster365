// Diet corrections on top of the master sheet (08.12.2026), judged by the ingredients.
// A wrong gluten or dairy label is a health risk. Used by sync-master-recipes.mjs and
// by apply-diet-fixes.mjs.

// Marked gluten-free in the sheet, but the ingredients are not.
export const NOT_GLUTEN_FREE = new Set([
  // Bread, wheat tortillas, bulgur, barley.
  "BR-E120", "BR-E103", "BR-E094", "BR-E100", "BR-E105", "BR-E085", "BR-E061",
  // Ordinary soy sauce or miso.
  "BR-C206", "BR-E119", "BR-C099", "BR-E033", "BR-C003",
  // Oats not called gluten-free in any language.
  "BR-E128", "BR-E106", "BR-E096",
]);

// Marked dairy-free in the sheet, but filled with cheese.
export const NOT_DAIRY_FREE = new Set(["BR-E143"]);

// Marked meat-free in the sheet, but made with chicken, turkey or sardines.
export const NOT_MEAT_FREE = new Set(["BR-E077", "BR-E091", "BR-E104", "BR-E115", "BR-E103"]);

// No gluten flag in the sheet, but checked: eggs, potatoes, spinach, onion, oil, pepper.
const CHECKED_FOR_HEALTHY_GUT = new Set(["BR-E069"]);

const isTrue = (value) => String(value || "").toUpperCase() === "TRUE";

// `row` is a master sheet row. Healthy Gut promises both gluten-free and dairy-free.
export function allowedIn(dir, row) {
  const id = row.global_id;
  const glutenFree = isTrue(row.is_gluten_free) && !NOT_GLUTEN_FREE.has(id);
  const dairyFree =
    (isTrue(row.is_dairy_free) || isTrue(row.is_plant_based)) && !NOT_DAIRY_FREE.has(id);
  if (dir === "gluten-free") return glutenFree;
  if (dir === "dairy-free") return isTrue(row.is_dairy_free) && !NOT_DAIRY_FREE.has(id);
  if (dir === "free-from") return CHECKED_FOR_HEALTHY_GUT.has(id) || (glutenFree && dairyFree);
  if (dir === "meat-free") return isTrue(row.is_meat_free) && !NOT_MEAT_FREE.has(id);
  if (dir === "plant-based") return isTrue(row.is_plant_based);
  // The same paella as SEA-C065.
  if (dir === "seafood") return id !== "GF-C008";
  return true;
}

const OATS_BG = [["ingredients", "овесени ядки", "безглутенови овесени ядки"]];

// [field in data.js, wrong text, right text]
export const TEXT_FIXES = {
  // The other five languages already say gluten-free oats.
  "BR-E068": OATS_BG, "BR-E071": OATS_BG, "BR-E072": OATS_BG, "BR-E077": OATS_BG,
  "BR-E080": OATS_BG, "BR-E091": OATS_BG, "BR-E092": OATS_BG,
  // Buckwheat translated as spelt, rye, breadcrumbs or plain wheat.
  "BR-C038": [
    ["recipe_en", "spelt flour", "buckwheat flour"],
    ["recipe_de", "Dinkelmehl", "Buchweizenmehl"],
    ["recipe_es", "harina de espelta", "harina de trigo sarraceno"],
    ["recipe_ru", "полбяную муку", "гречневую муку"],
    // Brunch has its own older wording.
    ["recipe_en", "plain flour", "buckwheat flour"],
    ["recipe_de", "<p>Mehl mit", "<p>Buchweizenmehl mit"],
    ["recipe_es", "harina común", "harina de trigo sarraceno"],
    ["recipe_ru", "пшеничную муку", "гречневую муку"],
  ],
  "BR-C109": [
    ["name_en", "French rye bread", "French buckwheat galette"],
    ["description_en", "Classic buckwheat bread", "Classic buckwheat galette"],
    ["recipe_en", "Roll out the dough and bake thin breadcrumbs.", "Whisk a buckwheat batter and cook a thin galette."],
    ["name_ru", "Французский ржаной хлеб", "Французская гречневая галета"],
    ["description_ru", "Классический гречневый хлеб", "Классическая гречневая галета"],
    ["recipe_ru", "Раскатайте тесто и обжарьте в тонких панировочных сухарях.", "Замесите жидкое гречневое тесто и испеките тонкую галету."],
  ],
  "PB-C037": [["recipe_es", "Cuece el trigo en caldo", "Cuece el trigo sarraceno en caldo"]],
  "PB-C078": [["recipe_es", "alubias y trigo<", "alubias y trigo sarraceno<"]],
};

// `recipe` is a data.js entry. Safe to run twice.
export function fixText(recipe) {
  const fixes = TEXT_FIXES[recipe.source_id] || [];
  for (const [field, wrong, right] of fixes) {
    if (!recipe[field].includes(right)) recipe[field] = recipe[field].replace(wrong, right);
  }
  for (const [field, , right] of fixes) {
    if (!recipe[field].includes(right)) console.warn(`${recipe.source_id} ${field}: check the fix by hand`);
  }
  return recipe;
}
