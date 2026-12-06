// Snitches Get Eaten — Last Slice, One Line (u-adzinsyariif-last-slice-one-line-12be72c5)
//
// Writes one line, in the voice of the last slice of pizza nobody took,
// to /output/entry.txt. Stdlib only, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate counts every character (1-140), so the line is written with no
// trailing newline: the file holds exactly the line, nothing else.
const LINE = "I saw who took the others. Snitches get eaten.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
