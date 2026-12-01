// Standup Alibi Sprint — make.fun entry for @iniwanz.
//
// The program carries one original excuse: a morning standup missed
// because of an elevator, an office fern, and a maintenance crew that
// took too long. Node 22, standard library only; the line is written
// verbatim to /output/entry.txt and checked twice, before and after
// the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi: concrete place, concrete plant, concrete payoff.
const ALIBI =
  "Sorry I missed standup — I got stuck in the elevator with the office fern, and by the time maintenance freed us, it had already given my update.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 180;

// The gate the bounty seals: one line, 1-180 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them, not as UTF-16 units — the em-dash must count as one.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (!line.toLowerCase().includes("standup")) {
    throw new Error(`${where}: line must be an excuse for missing standup`);
  }
  if (!line.includes("fern")) {
    throw new Error(`${where}: line must keep its concrete detail, the fern`);
  }
  if (!line.includes("—")) {
    throw new Error(`${where}: line must turn on its em-dash twist`);
  }
}

checkLine(ALIBI, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ALIBI, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== ALIBI) {
  throw new Error("written entry does not match the reviewed line");
}

console.log(`wrote ${OUTPUT_PATH} (${[...ALIBI].length} characters)`);
