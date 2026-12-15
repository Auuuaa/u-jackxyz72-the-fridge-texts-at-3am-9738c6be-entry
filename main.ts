import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "u up? it's 3am and you're eating shredded cheese in my light like a raccoon with a mortgage. close me or commit";

const trimmed = line.trim();
const charCount = [...trimmed].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry must be 1-160 characters, got ${charCount}`);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
