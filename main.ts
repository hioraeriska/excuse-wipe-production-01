// excuse-wipe-production-01: one line, the excuse blurted out after wiping prod.
// Writes the entry to /output/entry.txt (MAKEFUN_OUTPUT_DIR), no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I thought that tab was staging - prod's gone, the replica's ghosting us, and our backup is literally a folder named backup_final_v2.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
