// BlameRoute — writes the App Store description entry text to the output
// file, then reads it back and fails hard unless it is byte-identical to
// the intended 431-character text. Deterministic: no network, randomness,
// clock, or input; Node standard library only.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Late? BlameRoute turns your commute into a boss-ready excuse in one tap: it checks live traffic, weather, and transit delays, then drafts a funny one-liner to send before your manager asks. Choose professional, sheepish, or shameless; save favorites; and set smart alarms that learn your route. Try: 'Sorry I'm late—my train was so delayed, the driver started giving tours.' Download BlameRoute and never arrive empty-handed again.";

const EXPECTED_LENGTH = 431;
if (TEXT.length !== EXPECTED_LENGTH) {
  throw new Error(`entry text is ${TEXT.length} characters, expected ${EXPECTED_LENGTH}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);

const written = readFileSync(outPath);
if (!written.equals(Buffer.from(TEXT, "utf8"))) {
  throw new Error("entry.txt readback is not byte-identical to the entry text");
}
if ([...written.toString("utf8")].length !== EXPECTED_LENGTH) {
  throw new Error("entry.txt readback is not 431 characters");
}
console.log(`wrote ${EXPECTED_LENGTH} characters to ${outPath}`);
