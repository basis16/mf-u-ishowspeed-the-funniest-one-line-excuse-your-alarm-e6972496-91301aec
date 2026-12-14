import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I did ring \u2014 at the exact volume of your excuses, so you snoozed us both and blamed me for having no backbone. Literally. You removed my batteries Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
