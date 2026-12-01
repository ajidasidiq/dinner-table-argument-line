import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, funny sentence arguing an unpopular food opinion —
// the kind of line a guest would actually blurt out mid-meal.
// Built from two parts so the setup and the punch land separately.
const SETUP = "Salting food before tasting it is telling the cook";
const PUNCH = "you stopped listening years ago.";

const LINE = `${SETUP} ${PUNCH}`.trim();

// Guard: the entry must be one short, single line.
if (LINE.length < 1 || LINE.length > 180 || LINE.includes("\n")) {
  throw new Error(`Invalid entry line (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
// Explicit utf8 and exactly one trailing newline, no more, no less.
writeFileSync("/output/entry.txt", LINE.replace(/\n+$/, "") + "\n", {
  encoding: "utf8",
});
