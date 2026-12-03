import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Most people asking for advice are really asking you to agree it wasn't their fault.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);
