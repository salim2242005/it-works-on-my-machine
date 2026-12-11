import { mkdirSync, writeFileSync } from "node:fs";

// "It Works on My Machine: One Line Excuse"
// (u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
//
// The excuse that comes right after "it works on my machine":
// it names the exact thing that differed (prod's cache),
// the exact hour it broke (3:04 a.m., thirty seconds before
// the demo) and the exact person watching (the CEO, clicking
// the demo button twice).
const LINE =
  "It works on my machine: prod's cache expired at 3:04 a.m., thirty seconds before the CEO clicked the demo button twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
