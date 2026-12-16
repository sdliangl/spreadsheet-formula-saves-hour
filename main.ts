// One Spreadsheet Formula That Saves an Hour
// The formula is copy-paste ready, the example proves the output, and the checklist names the traps that actually bite.
// The whole entry is the text below: the program writes it, unchanged and
// deterministic, to entry.txt in the output directory the grader provides
// (MAKEFUN_OUTPUT_DIR locally, /output in the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Formula (Google Sheets, paste in D1; data in A2:B, item in A, amount in B):\n=QUERY(A2:B,\"select A, sum(B) where A is not null group by A order by sum(B) desc label A 'Item', sum(B) 'Total'\",0)\nExample:\nA        B     ->  D       E\nTea      3         Coffee  12\nCoffee   5         Tea     7\nTea      4\nCoffee   7\nWhen to use: turning hundreds of raw sales, expense or stock rows into a ranked total per item, no pivot table or manual subtotals.\nError checklist: amounts stored as text sum to nothing (Format > Number); blank item rows are filtered by the where clause; keep the header row out of A2:B; in Excel, QUERY does not exist, use a PivotTable instead; new rows below the data are picked up automatically because the range is open-ended. Bonus: add 'limit 10' before the closing quote for a top-10 board.";

const cap = 1000;
if (entry.length === 0 || entry.length > cap) {
  throw new Error(`entry must be 1..${cap} characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
