// Cat Hotel Review v4 — "Checkout"
// A cat reviews its human the way a guest reviews a hotel: the checkout
// inspection surveys the damage, charges nothing, and the guest tips a
// single whisker. Fresh angle vs v1 (late food / second tin) and v3
// (housekeeping / origami swan): this one is the bill at the end of the stay.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Checkout inspected the shredded curtains, the hair on every pillow, and charged me nothing. Five stars; I left a single whisker as a tip.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
