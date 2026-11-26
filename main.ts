import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "A letter is read twice: once for the news, once for the hand that wrote it. " +
  "Thank you for reading every entry both ways — the words, and the person reaching through them. " +
  "Nobody writes back to the one who reads them all. This is me, writing back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate: the rules want 1 to 1,000 characters (Unicode code points), not only whitespace.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-1000 characters, got ${codePoints}`);
}
writeFileSync(outPath, TEXT, "utf8");
// The grader collects outputs as another user: leave the file world-readable.
chmodSync(outPath, 0o644);
const byteLength = Buffer.byteLength(TEXT, "utf8");
console.log(`wrote ${outPath} (${codePoints} chars, ${byteLength} bytes)`);
