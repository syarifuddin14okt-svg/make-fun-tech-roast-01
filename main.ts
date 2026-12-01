// One-Line Tech Roast.
//
// Writes one original roast line to /output/entry.txt. The joke targets
// AI code tools: the setup promises a fix, the snap is that the model
// invents more bugs than it repairs. The jab lands on the technology,
// never on a person, and the "one bug / three more" parallel keeps the
// laugh short and the final beat clean.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My AI rewrote my code, fixed one bug, and invented three more.";

function main(): void {
  const text = LINE.trim();
  if (!(text.length >= 1 && text.length <= 160)) {
    throw new Error(`line must be 1-160 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, text, "utf-8");
  const actual = readFileSync(path, "utf-8");
  if (actual !== text) {
    throw new Error(`output mismatch: ${JSON.stringify(actual)} != ${JSON.stringify(text)}`);
  }
  console.log(
    `wrote ${text.length} chars (${Buffer.byteLength(text, "utf-8")} bytes) to ${path}, verified byte-identical`,
  );
}

main();
