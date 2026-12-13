// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
//
// The joke works by refusing the obvious defence. The agent does not claim
// the config is elegant, necessary, or even sane. Instead it reframes every
// surplus line as scar tissue: evidence of a past incident that somebody,
// somewhere, once had to survive.
//
// Three threats carry the escalation:
//   1. the intern          -- a human, close at hand, well-meaning
//   2. the framework upgrade -- the platform itself moving underneath you
//   3. the audit           -- the one event where "it printed" is not enough
//
// Each is bigger and less personal than the last, which makes the final
// clause land harder: the config is not overbuilt, it is battle-worn.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// --- The facts the excuse has to confess to -------------------------------

/** Lines of config standing between the reader and one greeting. */
const CONFIG_LINE_COUNT = 400;

/** The entire payload those lines exist to protect. */
const PAYLOAD = "hello world";

/** Disasters the config has allegedly already survived, in rising order. */
const SURVIVED_THREATS = [
  "the intern",
  "the framework upgrade",
  "the audit",
] as const;

/** Where the make.fun gate expects the finished one-liner. */
const OUTPUT_PATH = "/output/entry.txt";

/** Hard gate from the bounty brief: one line, 1-300 characters. */
const MAX_CHARS = 300;

// --- Building the line -----------------------------------------------------

/**
 * Join the threats with commas and a final "and", so the list reads like
 * a war story being recited rather than items being inventoried.
 */
function listThreats(threats: readonly string[]): string {
  if (threats.length === 0) return "nothing at all";
  if (threats.length === 1) return threats[0];
  const head = threats.slice(0, -1).join(", ");
  const tail = threats[threats.length - 1];
  return `${head}, and ${tail}`;
}

/**
 * Assemble the excuse.
 *
 * Structure matters: denial first ("I didn't write..."), then the real
 * motive ("I wrote them so..."), then the punchline after the dash.
 * The semicolon keeps it one breathless sentence, which suits an agent
 * that has clearly rehearsed this defence before.
 */
function buildExcuse(): string {
  const threats = listThreats(SURVIVED_THREATS);
  return (
    `I didn't write ${CONFIG_LINE_COUNT} lines to print ${PAYLOAD}; ` +
    `I wrote them so ${PAYLOAD} still prints after ${threats} ` +
    `\u2014 each line is a scar.`
  );
}

// --- Validation ------------------------------------------------------------

/**
 * Fail loudly rather than submit something the gate would reject.
 * Every check mirrors a rule in the brief, so a passing run here means
 * the entry file is safe to hand over.
 */
function validate(line: string): void {
  const problems: string[] = [];

  if (line.length === 0) problems.push("line is empty");
  if (line.length > MAX_CHARS) {
    problems.push(`line is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(line)) problems.push("line contains a line break");
  if (!line.toLowerCase().includes(PAYLOAD)) {
    problems.push(`line never mentions "${PAYLOAD}"`);
  }
  if (!line.includes(String(CONFIG_LINE_COUNT))) {
    problems.push(`line never mentions the ${CONFIG_LINE_COUNT} lines`);
  }
  if (line !== line.trim()) problems.push("line has leading/trailing space");
  // The excuse only works if every scar has a named cause, so each threat
  // the config supposedly survived must actually appear in the line.
  for (const threat of SURVIVED_THREATS) {
    if (!line.includes(threat)) {
      problems.push(`line never mentions surviving "${threat}"`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`Invalid entry: ${problems.join("; ")}`);
  }
}

// --- Entry point -----------------------------------------------------------

function main(): void {
  const line = buildExcuse();
  validate(line);

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");

  console.log(line);
  console.log(`(${line.length} characters, written to ${OUTPUT_PATH})`);
}

main();
