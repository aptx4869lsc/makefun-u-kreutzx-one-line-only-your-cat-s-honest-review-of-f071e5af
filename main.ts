import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = "/output";

const line =
  "You call that a meal? I watched you eat cold kibble over the sink at 2 a.m. " +
  "while I waited by an empty bowl — you're not my owner, you're my roommate who pays rent in chin scratches.";

function main(): void {
  try {
    readFileSync(join(inputDir, "prompt.txt"), "utf8");
  } catch {
    // No prompt file: still emit the deterministic entry.
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

main();
