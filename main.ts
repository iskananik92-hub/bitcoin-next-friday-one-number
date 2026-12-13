import { mkdirSync, writeFileSync } from "node:fs";

// One exact Bitcoin price for next Friday (Dec 18), one concrete reason:
// persistent spot ETF dip-buying below $105,000.
const LINE =
  "$108,437 on Friday, Dec 18: spot ETF desks have bought every dip under $105,000 for two weeks, and that bid doesn't take Fridays off.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

// Gate check: UTF-8 text, 1-160 characters, not only whitespace.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 160 || LINE.trim().length === 0) {
  throw new Error(`Entry line fails the gate: ${charCount} characters`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE + "\n", { encoding: "utf8" });
