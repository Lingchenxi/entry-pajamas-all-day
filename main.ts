// Pajamas all day, final round rewrite.
// Round two ranked 1521 of 2651, paid places ten.
// Sixteen fresh candidates were written this round.
// The noon outfit change won the set outright.
// Denial first: not in pajamas all day.
// Then the confession: a fresh pair at noon.
// Like a professional lands the deadpan twist.
// Specific time beats generic laziness again.
// Couch meeting angle retired after round two.
// Delivery driver line was the runner-up here.
// Elastic waistband jokes felt too familiar.
// One sentence, setup and punchline together.
// Instantly readable on the first pass.
// Revision one: noon kept as the pivot word.
// Revision two: professional kept as final beat.
// Edit one this session: noon pivot confirmed.
// Edit two this session: final line locked for the final.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I'm not in pajamas all day — I changed into a fresh pair at noon, like a professional.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
