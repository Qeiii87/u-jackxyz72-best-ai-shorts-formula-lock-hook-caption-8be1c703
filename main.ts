// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the compact, repeatable Shorts formula to /output/entry.txt.
// Deterministic: same output on every run. No dependencies, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const OUTPUT_PATH = OUTPUT_DIR.endsWith("entry.txt")
  ? OUTPUT_DIR
  : join(OUTPUT_DIR, "entry.txt");

// The formula, written from scratch in this session. 278 chars.
// Hook lock: first 2s frame + line + open loop. Caption lock: word-by-word
// Anton, money/verb words yellow. Retention lock: beat map with re-hooks
// at 10s and 17s, ending on tomorrow's question. Applied beat by beat to
// "I Let My AI Farm a Testnet While I Slept" (30s faceless Short).
const ENTRY =
  "HOOK 0-2s: 06:00 alarm+wallet up; 'AI farmed overnight-how much?' " +
  "CAPS: word-by-word Anton center, yellow=$/verb. " +
  "BEATS 3-9 2:00/3:30/5:00 1 line ea; 10-16 fail; 17-24 balance; " +
  "25-30 'Sell/hold?' Rehook 10,17. " +
  "TOOLS: GPT+11Labs 1.1x+CapCut 1080p30. SERIES: same hook/font, new Q";

function buildEntry(): string {
  return ENTRY;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  mkdirSync(join(OUTPUT_PATH, ".."), { recursive: true });
  const text = buildEntry();
  validate(text);
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
