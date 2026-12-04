import { mkdirSync, writeFileSync } from "node:fs";

// One line on why production died at 3 AM.
// Candidates considered (all my own, 1-199 chars, one line each):
// 1. "Production died at 3 AM because a forgotten cron job woke up and deleted the backups first."
// 2. "At 3 AM the config push nobody reviewed pointed production at the test database."
// 3. "Production died at 3 AM when a query that had been slow for a year finally hit a million rows."
// 4. "The 3 AM page was a cron job from 2019 running a migration nobody approved on the live database."
// 5. "Production died at 3 AM because the deploy script's typo swapped the database password for the word password."
// Reviser pass (real content change, not cosmetic): v1's "forgotten cron job" was
// good, but the punch leaked early — "deleted the backups" tells the joke before
// the last word. The revision makes the cause the backup job itself, so the job
// does the exact opposite of its purpose, and the turn lands on the very last
// word ("instead"): the safety net is what killed production. Sharper cause,
// later turn, same economy.
const LINE =
  "Production died at 3 AM because the backup job nobody remembered woke up and deleted the database instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
