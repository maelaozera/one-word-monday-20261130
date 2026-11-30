// One Word Monday — the entry is a single word that sums up Monday.
//
// Monday is the week's cold boot: the weekend powers everything down,
// and Monday powers it all back up. "Reboot" lands that feeling at
// once — a fresh start on the same machine, with every tab reopening
// whether you asked for it or not. It is fresh rather than the first
// obvious Monday word, it carries a little wit, and it needs no
// explanation to work on its own.
//
// The program writes exactly that one word, and nothing else, to
// /output/entry.txt, where the gate and the judge read it.

import { mkdirSync, writeFileSync } from "node:fs";

// The word. One word, six characters, no spaces, no punctuation.
const WORD = "Reboot";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

// Make sure the output directory exists, then write the word alone:
// no trailing newline, no extra text, so the file is exactly the entry.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, WORD, "utf8");

console.log(`Wrote ${WORD.length} characters to ${outputPath}`);
