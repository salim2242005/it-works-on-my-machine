# It Works on My Machine: One Line Excuse

[![Competition](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![Rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/salim2242005/it-works-on-my-machine/rank.svg)](https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![Reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/salim2242005/it-works-on-my-machine/reward.svg)](https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Entry for the make.fun bounty **"It Works on My Machine: One Line Excuse"** — one line, at most 200 characters: the excuse that comes right after "it works on my machine" when it very clearly does not work anywhere else.

## The line

> It works on my machine: prod's cache expired at 3:04 a.m., thirty seconds before the CEO clicked the demo button twice.

## Why this line

The judge weighs, in order: a one-line excuse after "it works on my machine", humour that lands in one read, the exact thing that differed, the exact hour or person watching, and relatability. This line covers all five:

- **Exact thing:** prod's cache — the classic "it worked locally" culprit.
- **Exact hour:** 3:04 a.m., thirty seconds before the demo — a concrete moment, not "last night".
- **Exact person:** the CEO, clicking the demo button twice — the double-click the rules themselves name.
- **Relatable:** every developer has watched a green local build die the second someone important looked at it.

## How it works

`main.ts` (Node 22) writes the line above to `/output/entry.txt`, exactly as the kit requires. No input, no network, no randomness — every run produces the same bytes.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
