import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I suck. Literally. I bump into furniture, eat your socks, and always come back to base. Swipe right if you like a low-maintenance roommate.";

function outputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    console.error("MAKEFUN_OUTPUT_DIR is not set");
    process.exit(1);
  }
  return join(outDir, "entry.txt");
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
const readBack = readFileSync(target, "utf8");
if (readBack !== LINE) {
  console.error("Read-back mismatch: entry.txt does not match the line");
  process.exit(1);
}
console.log(`Wrote ${LINE.length} characters to entry.txt`);
