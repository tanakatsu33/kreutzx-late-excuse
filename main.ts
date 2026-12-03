// make.fun entry: u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
// Writes a single-line late-for-work excuse to <output dir>/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Maximum allowed entry length, counted in Unicode code points.
const MAX_CHARS = 120;

// Setup: lists the escalating things the toddler hid. Keeps its trailing
// space so it joins cleanly with the kicker.
const SETUP =
  "Sorry I'm late — my toddler hid my shoes, my badge, and, judging by my hair, my dignity. ";
// Kicker: the punchline. It implies the dignity was the one item not recovered.
const KICKER = "I found two of the three.";

const ENTRY = SETUP + KICKER;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (/[\r\n\u2028\u2029]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Written exactly as-is, with no trailing newline.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
