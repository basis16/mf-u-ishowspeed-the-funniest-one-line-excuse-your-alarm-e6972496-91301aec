import { mkdirSync, writeFileSync } from "node:fs";

// 132 characters: one line, in the alarm clock's own voice.
const entry = "I rang at 7:00, but you hit snooze like it owed you money — by 7:09 I assumed you'd chosen unemployment and respected your decision.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
