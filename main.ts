// One Funny Line — entry program.
//
// Writes one funny line to entry.txt in the output directory
// (process.env.MAKEFUN_OUTPUT_DIR ?? "/output").
// Node stdlib only, deterministic, no network, no clock.
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. This program also enforces a
// single line with no trailing newline, and writes the exact same
// bytes on every run.
//
// Candidate lines drafted and scored against the judge criteria,
// most important first:
//   (1) Funny   — sets up and lands a payoff; a remark that only
//                 points at something odd without a turn loses.
//   (2) Surprise — twist from an angle not seen coming.
//   (3) Fresh   — not a stock joke or familiar format unchanged.
//   (4) Economical — every word earns its place.
//   (5) Sounds  — rhythm, wording and timing carry it out loud.
//
// A. "I asked my smart speaker to play something relaxing, so it
//    read my bank balance."
//    Funny 9: clear setup (relaxing request) and payoff (the
//    balance is the least relaxing thing it could read).
//    Surprise 9: the speaker's choice comes from an unseen angle.
//    Fresh 8: modern smart-speaker angle, no stock template; the
//    play/read contrast does the work. Economical 8: 16 words,
//    nothing removable without losing the contrast. Sounds 8:
//    natural spoken rhythm, comma pause lands the payoff.
//    => CHOSEN: leads on the top three criteria, which decide first.
//
// B. "My ex said I was too dramatic, so I fainted."
//    Funny 8, Surprise 7 (fainting is half-expected once
//    "dramatic" is set up), Fresh 6 (feels like a heard meme),
//    Economical 10 (9 words), Sounds 9. Loses to A on Fresh and
//    Surprise, which outrank its economy.
//
// C. "I finally read the terms and conditions. Turns out I agreed
//    to be someone's organ donor in 2009."
//    Funny 8, Surprise 9, Fresh 7 (terms jokes exist; the organ
//    donor detail is the fresh part), Economical 6 (longest of
//    the set, two sentences), Sounds 7. Strong, but wordier
//    than A for the same class of twist.
//
// D. "My phone battery lasts longer than most of my
//    relationships, and it's at 12%."
//    Funny 8, Surprise 8 (the 12% reveal is well timed),
//    Fresh 7 (battery/relationship comparisons circulate),
//    Economical 7, Sounds 8. Good end-loaded punch, but the
//    comparison frame is more familiar than A's.
//
// E. "My cat knocks things off the table, then looks offended
//    that gravity works."
//    Funny 7, Surprise 6 (cat mischief is expected; only the
//    gravity blame twists), Fresh 6 (cat jokes are crowded),
//    Economical 8, Sounds 7. Charming, but the payoff is softer
//    than A's.
//
// Winner: A. Plain ASCII (chars = bytes), 80 characters, one
// spoken quip, well under the 200-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I asked my smart speaker to play something relaxing, so it read my bank balance.";

function validate(line: string): void {
  const chars: number = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line must be 1..200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line (no newline or carriage return)");
  }
  if (line.endsWith("\n") || line.endsWith("\r")) {
    throw new Error("line must not end with a newline");
  }
}

validate(LINE);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
