import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "$49,850 next Friday: Dec 18 quarterly max pain sits at $50,000, so dealer hedging snaps every move back — expiry, not sentiment, sets the close.";

if (line.trim().length === 0 || line.length < 1 || line.length > 160) {
  throw new Error(
    `gate failed: entry must be 1-160 non-whitespace characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
