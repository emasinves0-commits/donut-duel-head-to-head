import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Donut Duel: Recipes Go Head to Head — one complete donut recipe (gate: 1-1000 chars).
const RECIPE: string = "TANGZHONG DONUTS - 12 rings\nDOUGH (57% hydration): 500g flour (25g tangzhong), 235g milk (125g tangzhong), 6g yeast, 60g sugar, 9g salt, 1 egg 50g, 40g butter.\n1. Tangzhong: whisk 25g flour + 125g milk to 65C till thick; cool 10 min. 2. Mix 475g flour, yeast, sugar, salt; add egg, 110g milk at 38C, tangzhong. 3. Knead 8 min, add butter, knead 6 min to windowpane. 4. Rise 60 min at 26C; chill 12-16h at 4C. 5. Temper 15 min; roll 1.5cm, cut 12x75g rings, 8cm. 6. Proof 40 min at 26-28C until doubled; poke: springs back slowly. 7. Heat 5cm neutral oil (1L) to 175C; fry 3 at a time, 60-75 sec/side, deep gold, centre 93C; drain 2 min.\nGLAZE (brown-butter maple): brown 60g butter 3 min to amber, nutty; whisk in 200g icing sugar, 45ml maple syrup, pinch salt; dip warm rings once, set 5 min.\nTIPS: 1. Mix tonight, fry tomorrow: custard-soft crumb, deep flavour, soft for days. 2. Hold oil at 175C; cooler oil soaks in. 3. Fry only doubled rings, or centres stay dense.";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

// Bounty gate: the judged entry must be 1-1000 characters.
// Validate before writing so an out-of-range recipe fails fast
// instead of producing an entry.txt the judges would reject.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`);
  }
}

function main(): void {
  validateEntry(RECIPE);
  const outDir: string =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, RECIPE, "utf8");
  chmodSync(outPath, 0o644);
}

main();
