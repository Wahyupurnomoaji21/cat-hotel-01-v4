// Cat Hotel Review v4 — "Checkout"
// A cat reviews its human the way a guest reviews a hotel: the checkout
// inspection surveys the damage, charges nothing, and the guest tips a
// single whisker. Fresh angle vs v1 (late food / second tin) and v3
// (housekeeping / origami swan): this one is the bill at the end of the stay.
//
// Structure: the review is assembled from its three beats — the damage
// survey, the verdict, and the tip — then written straight to the output
// directory the grader provides. No temp files, no rename: the grader
// mounts /output on a different filesystem, so a rename would fail EXDEV.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DAMAGE_SURVEY =
  "Checkout inspected the shredded curtains, the hair on every pillow, and charged me nothing.";
const VERDICT = "Five stars;";
const TIP = "I left a single whisker as a tip.";

function composeReview(): string {
  return [DAMAGE_SURVEY, VERDICT, TIP].join(" ");
}

function resolveOutputDir(): string {
  const provided = process.env.MAKEFUN_OUTPUT_DIR;
  if (provided) return provided;
  return join(dirname(fileURLToPath(import.meta.url)), "out");
}

function publish(review: string, outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review, "utf8");
}

publish(composeReview(), resolveOutputDir());
