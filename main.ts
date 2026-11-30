// washing-machine-says — make.fun entry
// Writes one line, the funniest thing a washing machine would say,
// to /output/entry.txt. Node 22, stdlib only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a lost coin in a jeans pocket becomes a roommate. The machine
// adopts the coin, moves it into the drum, then lands the smug twist —
// the coin contributes more to the household than the owner does.
// Concrete, drum-only details (jeans pocket, drum), first-person machine
// voice, misdirect (adoption, not theft), attitude held to the last word.
const ENTRY =
  "You left a coin in your jeans. I kept it. It lives in my drum now, and honestly, it contributes more to this household than you do.";

// The gate: 1-280 UTF-8 characters, not only whitespace.
// Character count and byte count are both checked: the gate counts
// characters, but a multi-byte slip would still break the size tie-break.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  Buffer.byteLength(ENTRY, "utf8") > 280 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
