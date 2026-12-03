import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Most people don't want advice, they want you to agree that it wasn't their fault.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);
