// Fortune in One Breath — one fortune-cookie line of wisdom, a single
// sentence written for a person living in 2026, short enough to fit a
// paper slip. Node 22, standard library only. Writes the line to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside
// the grader). Deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate fortunes, brainstormed and scored against the brief:
//  1. reads as a fortune for a person in 2026, 2. wise on re-reading,
//  3. memorable (rhythm / image / turn), 4. speaks to screens, speed
//  and uncertainty, 5. generous counsel, not a scolding.
// Each line is scored 0-5 on those five; the best wins.
type Candidate = { line: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    // Winner: the feed as the endless scroll of 2026, attention as the
    // one thing that cannot be rewound — counsel to pause, not a scold.
    line: "The feed will wait; your attention is the one thing it cannot rewind.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    line: "Your attention is the rarest currency; spend it where you want to live.",
    scores: [5, 4, 4, 4, 5],
  },
  {
    line: "Speed is not progress; the quiet hour is where your life happens.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    line: "What you scroll past still shapes you; choose what shapes you.",
    scores: [5, 4, 4, 5, 4],
  },
  {
    line: "Slow down: the future arrives one unhurried breath at a time.",
    scores: [4, 3, 4, 3, 5],
  },
  {
    line: "The algorithm knows your habits; only you know your hopes.",
    scores: [4, 4, 4, 5, 3],
  },
  {
    line: "Put the phone down and the day gets longer.",
    scores: [4, 3, 3, 4, 4],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function pickBest(candidates: Candidate[]): Candidate {
  const ranked = [...candidates].sort((a, b) => total(b) - total(a));
  return ranked[0];
}

function writeEntry(pick: Candidate): void {
  const line = pick.line;
  // Gate from RULES.txt: UTF-8 text, 1 to 80 characters, not only whitespace.
  const chars = [...line];
  if (chars.length < 1 || chars.length > 80) {
    throw new Error(`entry is ${chars.length} chars, outside the 1-80 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
  console.log(`entry.txt: ${chars.length} characters (winner scored ${total(pick)}/25)`);
  console.log(line);
}

writeEntry(pickBest(CANDIDATES));
