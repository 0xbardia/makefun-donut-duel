// Donut Duel entry: one complete donut recipe for 1 kg of high-protein flour.
// Writes the recipe text to ${MAKEFUN_OUTPUT_DIR}/entry.txt (default /output).
// Deterministic, no network, no secrets, reads nothing outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Soft, golden donuts from 1 kg high-protein flour.

Dough: 1 kg high-protein flour, 10 g instant yeast, 100 g sugar, 15 g salt, 3 eggs, 400 ml warm milk, 80 g soft butter, 1 tsp vanilla.

1. Mix flour with warm milk (35°C); rest 10 minutes to hydrate the strong flour. Add yeast, sugar, salt, eggs and vanilla; knead 8 minutes until smooth. Knead in butter 5 more minutes, until soft and stretchy.
2. Cover and proof 60-90 minutes at 25°C until doubled.
3. Roll 1 cm thick, cut rings, rest 30 minutes until puffy.
4. Fry at 175°C, 60-90 seconds per side, until deep golden. Drain on a rack.

Toppings: (1) Vanilla glaze - 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar - 150 g sugar with 2 tsp cinnamon; toss hot donuts.

Tips: (1) Keep oil at 175°C - cooler oil soaks in; use a thermometer. (2) Do not rush the proof: strong flour needs the full rise or donuts stay dense. (3) Fry a few at a time so the oil stays hot; eat within hours for the softest bite.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
