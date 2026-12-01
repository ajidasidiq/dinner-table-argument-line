import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, funny sentence arguing an unpopular food opinion —
// the kind of line a guest would actually blurt out mid-meal.
const LINE =
  "Salting food before tasting it is telling the cook you stopped listening years ago.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
