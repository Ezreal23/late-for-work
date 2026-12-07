// One Line Only: The Late-for-Work Excuse Contest — one line, 120 chars at most.
// The funniest excuse for being late to work, said straight-faced to a
// manager holding the door open.
//
// The line: an elevator stopped between floors with a man practicing
// trumpet — an absurd escalation with one concrete detail — and the turn
// reframes the lateness as a gain: "I arrived late but culturally
// enriched." No dead battery, no traffic jam, no oversleeping, no pun on
// the word late.
const line =
  "The elevator stopped between floors with a man practicing trumpet, so I arrived late but culturally enriched.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 120, `entry must be 120 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/arrived late/i.test(trimmed), "entry must name the lateness");
ok(/elevator|trumpet/i.test(trimmed), "entry must carry one concrete detail");
ok(
  ["elevator", "trumpet"].every((w) => trimmed.includes(w)),
  "entry must carry both the place and the absurd detail"
);
ok(!/\b(traffic|alarm|overslept|dead battery|flat t[iy]re)\b/i.test(trimmed), "entry must avoid the stale angles");
ok(
  /culturally enriched\.$/.test(trimmed),
  "entry must end on the twist (the lateness reframed as a gain)"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
