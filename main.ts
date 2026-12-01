// The Useless Invention Pitch Tank — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The StepOff shower head cuts the water when your foot touches the mat, so every shower is 0.4 seconds. We are raising $150,000. Our only customer showered exactly once. He is also our only investor.";

// Gate (RULES.txt): the entry must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line. Fail loudly here so a bad
// draft never ships. The guard never alters ENTRY — it only validates
// the frozen text. Verified locally 1 Des 2026 (R3 rework): ENTRY is 198
// characters, one line; two runs (empty output dir + stale output dir) wrote
// byte-identical entry.txt (SHA256 ac6001e8…). Fix vs 168-char R2 text:
// added the closing beat "He is also our only investor." — the single
// failure mechanism stays ONE (the 0.4-second shower); the new ending ties
// the raise to the only customer, per the shared Groq + Gemini round-2
// weakness (ending could be sharper).
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200, one line`);
}

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Carrier design: the grader may hand us a fresh output dir that does not
// exist yet, so create it first (recursive) — writeFileSync would fail on
// ENOENT otherwise. The entry text itself is never altered here.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
