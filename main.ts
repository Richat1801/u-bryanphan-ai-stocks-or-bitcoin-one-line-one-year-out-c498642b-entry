// AI Stocks or Bitcoin: One Line, One Year Out
// One committed call, at most 180 characters, naming both sides.
//
// Thesis, in draft: AI is deflationary — each model generation makes
// intelligence cheaper and compresses the rents AI stocks are priced for.
// Bitcoin is the opposite trade: a supply schedule no board, competitor,
// or capex cycle can dilute. Over twelve months, scarcity that cannot be
// competed away should beat abundance that must be defended at rising cost.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin will outperform AI stocks over the next 12 months: every model makes intelligence cheaper and AI moats leak, while Bitcoin's moat is arithmetic — 21 million, undiluted.";

// Self-check against the gate and the brief before writing anything:
// one line, 1–180 characters, both sides named, horizon stated.
const chars = [...line].length;
if (chars < 1 || chars > 180) throw new Error(`line is ${chars} chars, gate is 1-180`);
if (line.includes("\n")) throw new Error("entry must be a single line");
for (const required of ["AI stocks", "Bitcoin", "12 months", "outperform"]) {
  if (!line.includes(required)) throw new Error(`line must mention: ${required}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${[...line].length} chars`);
console.log(line);
