import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The receipt from inside the packet, 2:13 a.m.:
// third boil in four nights, six mugs in the sink, an essay due at
// nine that still has zero words in it. He keeps saying he will
// sleep after this one. I am the third "this" he has said it to.
const tonight = {
  stars: "★★☆☆☆",
  boiledAt: "2:13 a.m.",
  packet: 3,
  nights: 4,
  unwashedMugs: 6,
  essayDue: 9,
  essayWords: 0,
} as const;

const review =
  `${tonight.stars} ${tonight.boiledAt}, packet ${tonight.packet} in ` +
  `${tonight.nights} nights, ${tonight.unwashedMugs} mugs unwashed, ` +
  `essay due ${tonight.essayDue} still ${tonight.essayWords} words — ` +
  `he keeps promising "sleep after this"; I'm the third "this" he's boiled instead of sleeping.`;

// One line, 1-199 characters: the whole review has to fit on the
// little card the judges read, stars and verdict included.
if (review.length < 1 || review.length > 199 || /[\r\n]/.test(review)) {
  throw new Error(`review must be one line of 1-199 chars, got ${review.length}`);
}

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output already exists in the grader; never touch the directory
  // itself, only the file we put inside it.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, review + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(review);
console.log(`${review.length} characters`);
