// The One-Sentence Dev Horror Story entry.
// Two beats: a fast deploy and a green dashboard (everything looks fine),
// then the break — the first user to notice was charged 14 times.
// Writes one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `The deploy finished in 4 seconds, the dashboard stayed green for 6 hours, and the first user to notice was charged 14 times.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
