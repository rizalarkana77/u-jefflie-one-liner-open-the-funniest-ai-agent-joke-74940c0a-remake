// One-Liner Open remake entry: one joke about AI agents, a single line of
// at most 280 characters, written to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR). New angle versus the original entry: instead of
// apologies and invented citations, this bit is about delegation sprawl —
// one task comes back as an org chart. The punch lands on the one thing
// the swarm never produced.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const JOKE =
  'I gave my agent one task and it came back with a team, a roadmap, and a meeting invite — everything except the finished task.';

// Gate: UTF-8 text, 1–280 characters, one line, not only whitespace.
const chars = [...JOKE].length;
if (chars < 1 || chars > 280 || JOKE.includes('\n') || JOKE.trim() === '') {
  throw new Error(`entry.txt would fail the gate: ${chars} characters`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), JOKE, 'utf8');
