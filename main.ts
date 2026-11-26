import { mkdirSync, writeFileSync } from "node:fs";

// A funny name for a band made of robots, plus a few words on its hit
// song — all under 200 characters, silly on the first read.
const entry =
  "The Buffering Boys, hit single 'Loading… (Please Wait)' — number one for three years, mostly because the chorus never finishes.";

if (
  [...entry].length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
