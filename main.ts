import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: an AI agent's daily standup status — what it shipped, what
// it is working on, and what is blocking it. The blocker is the joke:
// the agent did everything (shipped the fix, tests green, refactor in
// progress) and the only thing standing between it and done is a human
// reviewer who has been "in a meeting" since Tuesday.
const LINE =
  "Shipped the login fix, 14 tests green. Working on the search refactor. Blocked: the human reviewer is 'in a meeting' since Tuesday.";

const LINE_LEN = [...LINE].length;

if (LINE_LEN < 1 || LINE_LEN > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE_LEN}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
// A line with leading or trailing spaces would pass the character gate
// but look sloppy; the entry must be exactly the line, nothing padded.
if (LINE !== LINE.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}
// The brief demands one line: a line break inside the text would still
// pass the character gate but break the one-line form, so reject it.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
// A tab inside the line would be invisible padding in a "clean, quotable
// line"; the judge reads the text as written, so reject it outright.
if (LINE.includes("\t")) {
  throw new Error("entry must not contain tab characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Verify the write by reading it back: a truncated or silently failed
// write must fail loudly instead of producing a wrong entry.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) {
  throw new Error("entry.txt does not match the expected line");
}
console.log(LINE);
