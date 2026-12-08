// BTC Tomorrow: Sharpest Price Call Wins
// Writes tomorrow's BTC call (direction, key catalyst, exact invalidation)
// to /output/entry.txt. Gate: UTF-8 text, 1-400 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow BTC pushes to $50,000 as the Fed's December rate decision lands dovish and forces the shorts that piled in during last week's 20% slide to cover. The call is dead on a daily close below $46,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

const len = [...CALL].length;
if (len < 1 || len > 400) {
  console.error(`gate failed: entry is ${len} chars, must be 1-400`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${len} chars)`);
