// SPDX-License-Identifier: MIT
// One Polite Rule for the Office Microwave — make.fun bounty
// u-luna-dev-one-polite-rule-for-the-office-microwave-8f0b5816
//
// The program writes one rule (at most 160 characters) to /output/entry.txt:
// the overly polite plea every office kitchen has been waiting for, taped
// above the shared microwave.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Kindly wipe the splatter you leave behind — the next lunch deserves to meet its own ingredients, not the ghost of yours.";

// The gate only accepts 1–160 characters of non-whitespace text, so fail
// loudly instead of writing an entry that can never be judged.
if (LINE.trim().length === 0 || [...LINE].length > 160) {
  throw new Error("entry line violates the 1–160 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Round-trip check: read the file back and fail loudly if what landed on
// disk is not byte-for-byte the gated line (truncation / encoding slip).
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== LINE) {
  throw new Error("entry.txt round-trip check failed: written file != LINE");
}
