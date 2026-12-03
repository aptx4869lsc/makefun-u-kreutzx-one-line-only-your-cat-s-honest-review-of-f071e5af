import { writeFileSync, mkdirSync } from "node:fs";

const outputDir = "/output";

// One Line Only: Your Cat's Honest Review of You
// Winner pattern: specific nouns + second-person address + reversal ending + full word count.
const line =
  "You call yourself the provider? I watched you eat cold kibble over the sink at 2 a.m. while I waited by an empty bowl — you're not my owner, you're my roommate who pays rent in chin scratches.";

function main(): void {
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(`${outputDir}/cat_review.txt`, `${line}\n`, "utf8");
  } catch (err) {
    console.error(String(err));
    process.exitCode = 1;
  }
}

main();
// revised in build pass 2: tightened output
