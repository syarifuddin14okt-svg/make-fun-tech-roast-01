// One-Line Tech Roast.
//
// Writes one original roast line to /output/entry.txt. The joke targets
// AI meeting summarisers: the setup promises a meeting summary, the snap
// lands on the speaker's whole career instead.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked the AI to summarise the meeting; it summarised my career instead — 'attended, said nothing, left early.'";

function main(): void {
  const text = LINE.trim();
  if (!(text.length >= 1 && text.length <= 160)) {
    throw new Error(`line must be 1-160 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("line must not be only whitespace");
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
