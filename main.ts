import { mkdirSync, writeFileSync } from "node:fs";

const line = "In 2030, your fridge, watch and group chat will hold a meeting about your sleep, then send you one summary you ignore with professional consistency.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
