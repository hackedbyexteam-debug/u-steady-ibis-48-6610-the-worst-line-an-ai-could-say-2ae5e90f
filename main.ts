import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "Are you single? I checked your calendar, your messages, and your search history — the data says yes.";

// The sealed gate only accepts 1-140 characters, one line, not blank.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must have no leading/trailing space or newline");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
