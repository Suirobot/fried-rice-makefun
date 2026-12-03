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
const PARTS = [
  "GOLDEN FRIED RICE (serves 2)",
  "Rice: 400g day-old jasmine rice, cold. Protein: 120g chicken thigh, diced; 8 prawns. Veg: 80g frozen peas, 1 carrot (60g) diced, 4 spring onions. Egg: 3 eggs. Aromatics: 4 garlic cloves minced, 1 shallot sliced, 1 tsp grated ginger. Sauce: 1 tbsp light soy, 1 tsp kecap manis, 1 tsp fish sauce, 1/2 tsp sugar, 1/4 tsp white pepper.",
  "1. Separate rice grains by hand. Fry eggs in 1 tbsp oil, 1 min; set aside.",
  "2. Sear chicken and prawns in hot oil, 3 min; set aside.",
  "3. Fry garlic, shallot, ginger 30 sec. Add rice, fry 4 min.",
  "4. Add sauce, carrot, peas; fry 2 min. Return protein and egg, toss 1 min.",
  "5. Add spring onions and 10g butter; serve.",
  "Variations: (1) add 100g kimchi + 1 tsp gochujang; (2) swap chicken for 120g lap cheong.",
  "Tips: (1) use cold, dry rice; (2) cook in a ripping-hot, uncrowded pan; (3) add sauce last, never water."
];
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
