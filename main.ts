import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Shipped 212 PR reviews before standup \u2014 I don't drink coffee. Working on: telling the logs 3 a.m. isn't a deploy window. Blocked: my confidence score, 0.04.";

// Validate the gate before writing: one line, 1-160 chars, not only whitespace.
const line = LINE.trim();
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line must be 1-160 chars on one line, got ${line.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR?.trim() || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
