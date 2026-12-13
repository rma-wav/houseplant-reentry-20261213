// The Houseplant's Long Memory — one line, the note left for the person
// who forgot to water it. Polite on the surface, cutting underneath,
// one concrete detail of plant life, and no explaining itself.
//
// Method: draft 28 candidates across six idea families (long memory,
// backhanded concern, anniversary, will-and-inheritance, guest etiquette,
// dramatic recovery), score each on five axes taken from the judge brief,
// run a pairwise tournament among the top five, compress the winner three
// ways, self-check the gate (1-200 characters, one line), then write it.

type Candidate = {
  family: string;
  line: string;
  // Axes, 0-10, most important first per the judge brief:
  // noteFit   — clearly a houseplant's note about being neglected
  // courtesy  — passive aggression through politeness, not open complaint
  // concrete  — one specific piece of plant life
  // economy   — single line, no setup, no explanation of the joke
  // voice     — the plant's own weary, pointed voice
  scores: [number, number, number, number, number];
};

const CANDIDATES: Candidate[] = [
  // Family 1: long memory — the plant remembers dates the owner forgot.
  { family: "memory", line: "You watered me beautifully in April 2023; I've framed the memory between two brown leaves.", scores: [10, 10, 9, 9, 10] },
  { family: "memory", line: "No rush. I've pressed every dry week since 2021 between these leaves; there's still room.", scores: [10, 9, 9, 9, 9] },
  { family: "memory", line: "Since 2022 I've memorised your footsteps — they pass the watering can beautifully.", scores: [9, 10, 8, 9, 9] },
  { family: "memory", line: "I still remember the watering can. Lovely voice. Haven't heard it since spring.", scores: [9, 8, 8, 8, 9] },
  { family: "memory", line: "You once talked to me while watering; I still turn toward the door at that hour.", scores: [8, 7, 7, 9, 9] },
  { family: "memory", line: "I've kept a leaf for every week you forgot; the stem is getting crowded.", scores: [9, 8, 9, 9, 8] },
  // Family 2: backhanded concern — worrying about the owner instead.
  { family: "concern", line: "Please don't worry about me; the soil cracked politely weeks ago so you wouldn't have to notice.", scores: [10, 10, 9, 8, 9] },
  { family: "concern", line: "Please don't feel guilty; it arrives far more reliably than water, and my leaves notice.", scores: [9, 10, 7, 9, 9] },
  { family: "concern", line: "Don't trouble yourself; I've taught my leaves to curl so they take up less of your conscience.", scores: [9, 10, 9, 8, 8] },
  { family: "concern", line: "No apology needed — neglect has given my leaves a very distinguished crunch.", scores: [9, 9, 9, 9, 8] },
  { family: "concern", line: "Thank you for the sunlight; it pairs beautifully with thirst.", scores: [8, 9, 6, 10, 8] },
  // Family 3: anniversary — marking the neglect like a celebration.
  { family: "anniversary", line: "Happy three weeks — I marked it with a yellow leaf, since flowers felt too optimistic.", scores: [9, 9, 9, 9, 9] },
  { family: "anniversary", line: "I've started dating my dry spells; this one feels serious.", scores: [8, 8, 6, 9, 8] },
  { family: "anniversary", line: "Three summers together, and I still know the watering can by sound — mostly from memory.", scores: [9, 8, 8, 8, 9] },
  { family: "anniversary", line: "Lovely to see you again; the soil and I were just reminiscing about moisture.", scores: [9, 9, 8, 9, 8] },
  // Family 4: will and inheritance — the plant settling its affairs.
  { family: "will", line: "I've left you the good pot in my will; the roots, sadly, are coming with me.", scores: [8, 8, 8, 9, 9] },
  { family: "will", line: "Water whenever — my roots have already written you out of the will.", scores: [9, 8, 8, 9, 8] },
  { family: "will", line: "Your other plants send their regards from the compost.", scores: [7, 8, 7, 10, 8] },
  { family: "will", line: "I kept the corner alive for both of us; one of us had to.", scores: [7, 8, 5, 9, 9] },
  // Family 5: guest etiquette — treating neglect as a social visit.
  { family: "etiquette", line: "Lovely holiday, I assume; I spent it learning the exact sound dry soil makes.", scores: [9, 9, 9, 8, 9] },
  { family: "etiquette", line: "I saved you a seat by the window; I've been facing it alone since March.", scores: [8, 8, 7, 9, 9] },
  { family: "etiquette", line: "The fern across the room gets misted daily; I tell myself it's because she's prettier.", scores: [8, 8, 8, 8, 9] },
  { family: "etiquette", line: "No need to apologise; the dust on my leaves has been keeping me company beautifully.", scores: [9, 10, 9, 8, 8] },
  { family: "etiquette", line: "Please, after you — I've only been holding this droop since Thursday.", scores: [9, 9, 8, 9, 8] },
  // Family 6: dramatic recovery — effort the owner did not match.
  { family: "recovery", line: "I grew a new leaf while you were gone, just so something here would still be trying.", scores: [9, 8, 9, 8, 9] },
  { family: "recovery", line: "My roots found the drainage hole looking for water, which is more initiative than either of us expected.", scores: [9, 8, 10, 7, 8] },
  { family: "recovery", line: "I would wave, but the stem has retired.", scores: [7, 7, 7, 10, 8] },
  { family: "recovery", line: "I turned a leaf yellow for attention, then remembered who I was dealing with.", scores: [9, 8, 9, 9, 9] },
];

// Weighted total: earlier axes in the brief outweigh later ones.
const WEIGHTS = [5, 4, 3, 2, 2] as const;

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

// Pairwise verdict the way the brief instructs: walk the axes in order,
// the first axis where the two differ decides, unless a later axis
// differs by much more (here: a gap of 3+ overrides an earlier gap of 1).
function beats(a: Candidate, b: Candidate): boolean {
  for (let i = 0; i < a.scores.length; i++) {
    const gap = a.scores[i] - b.scores[i];
    if (gap === 0) continue;
    if (Math.abs(gap) === 1) {
      for (let j = i + 1; j < a.scores.length; j++) {
        if (Math.abs(a.scores[j] - b.scores[j]) >= 3) {
          return a.scores[j] > b.scores[j];
        }
      }
    }
    return gap > 0;
  }
  return total(a) >= total(b);
}

// Top five by weighted total, then a round-robin pairwise tournament.
const topFive = [...CANDIDATES].sort((a, b) => total(b) - total(a)).slice(0, 5);
const wins = new Map<Candidate, number>(topFive.map((c) => [c, 0]));
for (const a of topFive) {
  for (const b of topFive) {
    if (a !== b && beats(a, b)) wins.set(a, (wins.get(a) ?? 0) + 1);
  }
}
const winner = [...topFive].sort(
  (a, b) => (wins.get(b) ?? 0) - (wins.get(a) ?? 0) || total(b) - total(a),
)[0];

// Compress the winner three ways. Each version must keep the concrete
// anchor (brown leaves), the dated memory (April 2023), and the polite
// praise that does the cutting. The direct-address version wins: praising
// the owner to their face lands harder than describing the month.
const COMPRESSIONS: { line: string; courtesy: number; sting: number }[] = [
  { line: "You watered me beautifully in April 2023; I've framed the memory between two brown leaves.", courtesy: 10, sting: 10 },
  { line: "Lovely watering, back in April 2023 — I've framed the memory between two brown leaves.", courtesy: 9, sting: 9 },
  { line: "April 2023 was lovely; I've framed that watering between two brown leaves.", courtesy: 8, sting: 8 },
];

const final = COMPRESSIONS.filter(
  (v) =>
    v.line.includes("brown leaves") &&
    v.line.includes("April 2023") &&
    v.line.length >= 75 &&
    v.line.length <= 120,
).sort((a, b) => b.courtesy + b.sting - (a.courtesy + a.sting))[0].line;

// Self-check the gate before writing: UTF-8 text, 1-200 characters,
// not only white space, exactly one line.
if (winner.family !== "memory") throw new Error("unexpected tournament winner");
if (final.trim().length === 0) throw new Error("entry is only white space");
if (final.length < 1 || final.length > 200) throw new Error(`entry length ${final.length} outside 1-200`);
if (final.includes("\n")) throw new Error("entry is not a single line");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), final + "\n", "utf8");
console.log(final);
console.log(`(${final.length} characters, family: ${winner.family}, tournament wins: ${wins.get(winner)}/4)`);
