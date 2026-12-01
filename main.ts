import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "My dog ate my deadline, then the printer jammed, then I remembered I never actually started.";

// Paths are resolved from this file, never from process.cwd().
const scriptDir = dirname(fileURLToPath(new URL(".", import.meta.url)));
if (!scriptDir) {
  throw new Error("could not resolve entry directory");
}

if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = (process.env.MAKEFUN_OUTPUT_DIR || "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
