import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant's Complaint, One Line — the single text a houseplant
// sends its owner after a week without water.
const LINE =
  "Dave, 2 a.m. I've counted 47 leaves on your floor. The curtains are next.";

// Guard: the gate requires 1-140 chars and at most 20 words, one line.
const text = LINE.trim();
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry length ${text.length} out of range 1-140`);
}
if (text.split(/\s+/).length > 20) {
  throw new Error("entry exceeds 20 words");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
