import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this script's own directory from its URL, never from the
// working directory, so the program behaves the same wherever it is run.
const scriptDir = dirname(fileURLToPath(import.meta.url));

const LINE =
  "My smart lock updated overnight and now needs a password, a fingerprint, and a short interview before it lets me out of the house.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The output directory is created if needed; it is never removed.
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // A read-only filesystem still leaves a usable file behind.
}

console.log(LINE);
console.log(`Wrote ${target} from ${scriptDir}`);
