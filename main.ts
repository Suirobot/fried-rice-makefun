// Assembly order: the sections below are declared in serving
// order (title, ingredients, steps, variations, tips), joined
// with newlines into one line, checked against the cap, and
// only then written out by main() at the bottom of this file.
// The Seriously Upgraded Fried Rice Recipe — entrypoint.
// Writes one complete fried rice recipe (at most 1000 characters)
// to /output/entry.txt.
// Competition: u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// (make.fun, account @bangjacky). The recipe is assembled from its
// sections below, so the ingredient list, the method, the variations
// and the tips stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The recipe, section by section: the title and the amounts first,
// then the numbered method, the two variations and the three tips.
// Each section is named so a step can be edited (or reordered) in
// exactly one place, and the assembly below reads in serving order.
const TITLE =
  "GOLDEN FRIED RICE (serves 2): yolk-coat rice - grains fry golden, separate.";
const INGREDIENTS =
  "400g day-old rice; 120g chicken; 60g carrot; 80g peas; 4 spring onions (whites/greens split); 3 eggs (yolks coat rice, whites = ribbons); 4 garlic cloves; 1 shallot; 1 tsp ginger; sauce: 1 Tbsp light soy, 2 tsp kecap manis, 1 tsp fish sauce, 1/2 tsp sugar, 1/4 tsp white pepper.";
const STEPS = [
  "1. Rub yolks into rice; break all clumps.",
  "2. Ripping-hot wok, 1 Tbsp oil: whites 30 sec, chicken 3 min; reserve.",
  "3. 1 Tbsp oil; garlic, shallot, ginger, whites: 30 sec. Rice in; press 30 sec to char, toss 4 min.",
  "4. Sauce round the hot edge to caramelise; add carrot, peas, chicken; toss 2 min.",
  "5. Ribbons, greens, 10g butter in; serve."
];
const VARIATIONS =
  "Vary: (1) Kimchi +100g, gochujang 1 tsp, no kecap. (2) Lap cheong 100g for chicken + basil.";
const TIPS =
  "Tips: (1) Separate: chill rice uncovered overnight, or tray-dry 30 min. (2) Smoky: hottest pan, small batches, 30-sec no-stir char = home wok hei. (3) Never soggy: sauce last, at the edge; no water, no crowding.";
const PARTS = [TITLE, INGREDIENTS, ...STEPS, VARIATIONS, TIPS];
const LINE = PARTS.join("\n");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 1000;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
