// Your Houseplant's One-Line Review of You
// Writes the houseplant's one-line performance review of its caretaker
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Stdlib only, deterministic, no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked for sun, water, and a schedule. He gave me a north window, a splash, and vibes.";

// Strict validation: 1-199 characters, exactly one line, no control
// characters, no leading or trailing whitespace.
const chars = [...LINE];
const hasControlChar = [...LINE].some((ch) => {
  const code = ch.codePointAt(0);
  return code !== undefined && (code < 0x20 || code === 0x7f);
});
if (
  chars.length < 1 ||
  chars.length > 199 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  hasControlChar
) {
  console.error(
    "entry line failed validation (must be 1-199 chars, single line, no control characters, no surrounding whitespace)",
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read-back byte-identity verify: the file on disk must be exactly the
// UTF-8 bytes of the validated line, nothing more, nothing less.
const expected = Buffer.from(LINE, "utf8");
const actual = readFileSync(outPath);
if (!actual.equals(expected)) {
  console.error(
    `entry output failed read-back verify (${actual.length} bytes on disk, ${expected.length} expected)`,
  );
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to ${outPath} (verified ${actual.length} bytes)`);
