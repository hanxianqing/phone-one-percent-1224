// At 1%, the phone itemizes where the other 99% went.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm at 1% because you spent 99% filming your cat; I can call your mom or load the map, not both.";

if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`line is ${line.length} chars, gate is 1-140`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? (existsSync("/output") ? "/output" : "./output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
