// make.fun entry: "ETH Tomorrow: Sharpest Price Call Wins".
//
// One program, one call. The call is assembled below from its three
// scored parts — a direction, a single checkable catalyst, and one
// exact invalidation price — then written verbatim to /output/entry.txt.
// No network, no clock, no randomness: the text is fixed at build time,
// so the file it produces is identical on every run.
//
// Market context pinned when this was written (9 Dec 2026, ~09:40 CST):
// ETH about $1,427 (CoinGecko $1,427.35, Coinbase $1,426.99), BTC about
// $47,350. The Fed decides today (a +25bp hike to 4.00-4.25% is widely
// expected); November CPI is released tomorrow, Thu 10 Dec, 08:30 ET,
// with consensus core CPI +0.2% m/m. A soft print is the catalyst:
// it revives rate-cut hopes and bids risk assets back up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- the three parts the judge scores -------------------------------

// Direction: long. One sentence, no hedge, no second side.
const DIRECTION = "Long ETH tomorrow";

// Catalyst: one specific, checkable event with a number attached —
// the November CPI release, core at or below +0.2% month on month,
// as published by the BLS on the morning of 10 December.
const CATALYST =
  "a soft November CPI print (core at or below +0.2% m/m) revives " +
  "rate-cut hopes and puts a bid back under risk assets after today's Fed hike";

// Invalidation: a single exact price. $1,398 sits just under the
// $1,400 round number, about 2% below where ETH trades now; if ETH
// trades there, the long thesis is wrong, full stop.
const INVALIDATION = "The call dies if ETH trades below $1,398.";

// --- assembly and gate ----------------------------------------------

const ENTRY = `${DIRECTION}: ${CATALYST}. ${INVALIDATION}`;

const GATE_MIN = 1;
const GATE_MAX = 240; // this bounty's gate, from its RULES.txt

function assertGate(text: string): void {
  const length = Array.from(text).length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`entry is ${length} chars; gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text !== text.trim() || text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one trimmed line");
  }
  for (const must of ["Long", "CPI", "$1,398"]) {
    if (!text.includes(must)) {
      throw new Error(`entry lost a required piece: ${must}`);
    }
  }
}

function main(): void {
  assertGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "entry.txt");
  writeFileSync(dest, ENTRY, { encoding: "utf8", flag: "w" });
  // Read it straight back: the grader must see exactly this text.
  const roundTrip = readFileSync(dest, "utf8");
  if (roundTrip !== ENTRY) {
    throw new Error("round-trip mismatch: file does not hold the entry");
  }
  console.log(`entry.txt written and verified (${Array.from(ENTRY).length} chars)`);
  console.log(ENTRY);
}

main();
