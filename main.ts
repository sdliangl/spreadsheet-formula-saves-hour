// One Spreadsheet Formula That Saves an Hour
// XLOOKUP with a fallback: no more #N/A cleanup marathons.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Kill an hour of #N/A cleanup: =XLOOKUP(A2,Prices!A:A,Prices!B:B,\"check price\") matches everything and flags misses in one fill-down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tip + "\n", "utf8");
console.log(tip);
