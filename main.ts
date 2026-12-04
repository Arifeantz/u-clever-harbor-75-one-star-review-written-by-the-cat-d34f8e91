// One-Star Review, Written by the Cat
// make.fun bounty: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
//
// DRAFT CANDIDATES (judged against the brief's five criteria, in order):
//   A: "One star. He replaced my lap with a standing desk, so I ate his mouse. It squeaked."
//      17 words, 83 chars. ONE surreal image (the cat ate the computer
//      mouse), concrete props (standing desk, mouse), sharp opening
//      ("One star."), sting closer ("It squeaked."). First person AS the
//      cat; the grievance is feline (my lap was taken) and the revenge is
//      feline too. Picked.
//   B: "One star. My sunbeam moved to the recycling box, my lap became a
//      standing desk, and dinner was an hour late. I ate the mouse."
//      Rejected: a three-item list, not one image; playbook rule 21 —
//      review boards want ONE surreal image, ultra-short, no lists.
//   C: "One star. He calls the cardboard box 'the office,' feeds me at
//      6:02, and took my chair. I ate his mouse. It squeaked."
//      Rejected: also a list (box + feeding time + chair) before the
//      punchline; the extra beats dilute the single image and push the
//      length past the ultra-short sweet spot.
//
// Candidate A wins on every criterion: (1) unmistakably a cat's one-star
// verdict on the home-office setup (lap vs standing desk); (2) one real
// comic idea, not a list; (3) feline voice throughout (lap, mouse,
// squeak); (4) concrete home-office detail named (standing desk, mouse);
// (5) every word earns its place, 17 words, sharp open, sting close.
// Also deliberately fresh material: no Dave, no Zoom mute, no litter
// tray, no "filed from his keyboard" — nothing recycled from the 1 Dec
// Cat Hotel Review entry.

// REVISION 1 — harden the write: read the file back and verify it is
// byte-identical to REVIEW, and log the word count so the ~20-word brief
// is checked at run time, not just in comments. A silent write failure
// (wrong dir, truncated write) must fail loudly instead of shipping a
// stale or empty entry.txt. No trailing newline is written: the gate
// counts characters, and the review is exactly REVIEW.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, exactly as submitted. 83 characters, 17 words, one line.
export const REVIEW =
  "One star. He replaced my lap with a standing desk, so I ate his mouse. It squeaked.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 130 characters,
// not only white space.
function validate(text: string): void {
  if (text.length < 1 || text.length > 130) {
    throw new Error(`review must be 1-130 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  // REVISION 2 — the brief asks for roughly 20 words and criterion 5
  // rewards every word earning its place; guard the word count in code
  // (10–25 words) so a later edit cannot silently drift the review out
  // of the ultra-short shape playbook rule 21 demands.
  const words = text.trim().split(/\s+/).length;
  if (words < 10 || words > 25) {
    throw new Error(`review must be 10-25 words, got ${words}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(REVIEW);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== REVIEW) {
  throw new Error("entry.txt round-trip mismatch");
}
const words = REVIEW.trim().split(/\s+/).length;
console.log(
  `wrote ${REVIEW.length} chars, ${words} words to ${outPath}`,
);
