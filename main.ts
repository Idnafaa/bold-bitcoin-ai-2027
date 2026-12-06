// One Line, 2027: The Bold Bitcoin and AI Call — writes one line to /output/entry.txt.
// Gate: UTF-8 text of 1 to 180 characters. Must be bold and checkable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: by end-2027 autonomous AI wallets out-hold every single ETF
// client position — checkable against on-chain agent wallets vs ETF filings.
const LINE = "By December 2027, AI agents will hold more Bitcoin in autonomous wallets than any single ETF holds for its clients — machines saving in the money humans still debate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
