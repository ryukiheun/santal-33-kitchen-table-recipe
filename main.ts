// Santal 33 at the Kitchen Table — a beginner DIY perfume recipe.
// Writes the recipe (<= 1000 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// 100 g batch: grams per ingredient. The fragrance materials total 20 g
// (a 20% parfum-strength concentrate) in 80 g of perfumer's alcohol.
const ingredients = [
  ["Perfumer's alcohol, 95%", 80.0],
  ["Sandalwood oil/accord", 7.0],
  ["Cedarwood oil", 3.0],
  ["Ambroxan 10% in DPG", 2.5],
  ["Iris accord (alpha-irone)", 2.0],
  ["Violet accord (ionones)", 1.5],
  ["Leather accord", 1.5],
  ["Papyrus accord (cypriol)", 1.5],
  ["Cardamom oil", 1.0],
];

const total = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(total - 100) > 1e-9) {
  throw new Error(`batch must total 100 g, got ${total} g`);
}

const lines = ingredients.map(
  ([name, grams]) => `- ${name}: ${grams.toFixed(1)} g`,
);

const recipe = `Santal 33 at the Kitchen Table — 100 g Beginner Batch

Inspired by Santal 33's notes: sandalwood, cardamom, iris, violet, ambrox, leather, papyrus, cedar.

Ingredients:
${lines.join("\n")}
Total: 100.0 g (20% fragrance)

Method:
1. Tare a clean glass bottle on a kitchen scale.
2. Add the fragrance materials one by one, taring between each.
3. Add the alcohol, cap tightly, shake 1 minute.
4. Macerate 3-4 weeks in a cool, dark cupboard, shaking gently every few days as the sandalwood and leather round out.
5. Optional: chill overnight, strain through a coffee filter, bottle.

Safety: patch-test first — dab a little on your inner elbow, wait 24 hours, stop if it itches or reddens. Keep off broken skin, away from eyes, flames and children.
`;

if (recipe.length > 1000) {
  throw new Error(`recipe is ${recipe.length} characters, over the 1000 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} characters, ${total.toFixed(1)} g batch)`);
