// The Excuse You Blurt Out After Wiping Production — one line, at most
// 140 characters: the excuse a developer blurts in the first second
// after deleting the production database. Blurted, not written: the
// backup was inside the database that just got deleted.
import * as fs from "node:fs";

const EXCUSE =
  "The backup is fine — it was stored inside the database I just deleted.";

const checks = {
  length: EXCUSE.length >= 1 && EXCUSE.length <= 140,
  singleLine: !EXCUSE.includes("\n") && EXCUSE.trim() === EXCUSE,
  onSubject: /backup|database/i.test(EXCUSE),
  blurtedVoice: EXCUSE.startsWith("The backup is fine"),
  punchLandsLast: EXCUSE.endsWith("deleted."),
};

for (const [name, ok] of Object.entries(checks)) {
  if (!ok) throw new Error(`gate failed: ${name}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars to /output/entry.txt`);
