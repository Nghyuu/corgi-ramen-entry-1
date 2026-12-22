// Corgi Ramen in Zero Gravity
// Emits the bundled illustration as the single entry picture.
// The artwork shows an upside-down astronaut corgi chasing a
// spiralling ramen noodle in front of a round Earth window.

import { copyFileSync, chmodSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "image.png");
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

try {
  chmodSync(target, 0o644);
} catch {
  // A read-only grader mount can refuse chmod; the copy itself
  // is already complete, so this must not fail the run.
}

console.log(`wrote ${target}`);
