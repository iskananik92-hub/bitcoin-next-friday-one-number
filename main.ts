import { mkdirSync, writeFileSync } from "node:fs";

// One exact price, one positioning reason: six days of negative perp
// funding while spot holds above $106,000 means shorts keep paying to
// stay short a market that will not fall — covering is the fuel.
const ENTRY =
  "$113,208 on Friday, Dec 18: perp funding has stayed negative for 6 days above $106,000, so shorts are paying rent on a trade already losing.";

const MAX_CHARS = 160;
// Count Unicode code points, not UTF-16 units, so the gate matches the
// spec's character limit even if the line ever gains non-ASCII text.
const charCount = [...ENTRY].length;

if (charCount < 1 || charCount > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `gate FAIL: entry is ${charCount} chars (allowed 1-${MAX_CHARS}, not only whitespace)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`gate PASS: ${charCount}/${MAX_CHARS} chars -> /output/entry.txt`);
