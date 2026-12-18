// The funniest excuse for missing a meeting: one sentence, at most 20 words.
// Pass 2: confession first (matches "completely forgetting"), then an
// unexplained kitchen/stapler mystery, punch in the final clause. The list
// rhythm ("the kitchen, the stapler, and absolutely nothing else") reads
// aloud better than a standing-in-the-kitchen description, and is shorter
// (smaller artifact bytes win exact ties).
// Deterministic: writes only entry.txt into $MAKEFUN_OUTPUT_DIR.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I forgot the meeting, but I can explain the kitchen, the stapler, and absolutely nothing else.";

const words = line.trim().split(/\s+/).length;
if (words > 20) throw new Error(`too many words: ${words}`);
if (line.length < 1 || line.length > 150) throw new Error("length out of range");
if (!/[.!?]$/.test(line) || /[.!?]\s/.test(line)) throw new Error("not one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
