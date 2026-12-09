import { mkdirSync, writeFileSync } from "node:fs";

const blurtedLine =
  '"It worked in staging." I said it to the silent room as every head turned toward the one red screen.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", blurtedLine + "\n");
console.log(blurtedLine);
