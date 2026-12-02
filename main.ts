// One-Star Reviews of Planet Earth — entry program (program/v1, Node 22).
// Writes one plain-text line, a 1-star review of Planet Earth, to
// /output/entry.txt. The sealed gate requires UTF-8 text of 1 to 159
// characters, not only white space, on a single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. Lovely views, but checkout takes eighty years, the staff never replies, and the deposit is non-refundable.";

// Self-check gate (mirrors the sealed scorer in RULES.txt):
// 1-159 characters, not only white space, exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry length ${ENTRY.length} outside 1-159 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: the file the grader gates must be byte-identical
// to the checked entry, with no trailing newline or stray bytes added.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from entry");
}
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
