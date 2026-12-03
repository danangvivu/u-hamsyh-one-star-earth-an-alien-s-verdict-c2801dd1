// One-Star Earth: An Alien's Verdict
// Writes the one-star review of Earth, filed by a disappointed alien tourist,
// to /output/entry.txt — exactly one sentence, 112 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "One star: Earth's gravity snapped my antenna on landing in Tucson, and my host Mia paid $400 to fill the crater.";

// The sealed gate accepts 1–250 UTF-8 characters, not only whitespace, and the
// brief allows at most two sentences. Fail loudly instead of writing an
// invalid entry that would be listed with 0 and no rate.
if (ENTRY.length < 1 || ENTRY.length > 250) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1–250 gate`);
}
if (ENTRY.trim().length === 0 || (ENTRY.match(/\./g) ?? []).length > 2) {
  throw new Error("entry must be non-blank and at most two sentences");
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${out}`);
