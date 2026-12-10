import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Donut Duel: Recipes Go Head to Head — one complete donut recipe (gate: 1-1000 chars).
const RECIPE: string = "TANGZHONG COLD-FERMENT DONUTS - 12 rings\nDOUGH (57% hydration): 500g bread flour (25g for tangzhong), 235g milk (125g for tangzhong), 6g yeast, 60g sugar, 9g salt, 1 egg 50g, 40g butter.\n1. Tangzhong: whisk 25g flour + 125g milk to 65C until thick; cool 10 min. 2. Mix 475g flour, yeast, sugar, salt; add egg, 110g milk at 38C, tangzhong. 3. Knead 8 min; add butter, knead 6 min to windowpane. 4. Rise 60 min at 26C; chill 12-16h at 4C. 5. Roll 1.5cm, cut 8cm rings, rest 10 min. 6. Proof 40 min at 26-28C until doubled; poke test: springs back slowly. 7. Fry at 175C, 60-75 sec a side, 3 at a time, deep gold, crisp shell; drain 2 min.\nGLAZE (brown-butter maple): brown 60g butter till nutty, whisk in 200g icing sugar, 45ml maple syrup, pinch salt; dip warm rings once, set 5 min.\nTIPS: 1. Tangzhong + cold ferment: custard-soft crumb, deep flavour, soft for days. 2. Hold oil at 175C - cooler oil soaks in; use a thermometer. 3. Fry only doubled rings, or centres stay dense.";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function main(): void {
  if (RECIPE.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${RECIPE.length}`);
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
}

main();
