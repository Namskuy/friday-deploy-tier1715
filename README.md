# One Line, Real Pain: Deploying on a Friday

[![Make.fun bounty](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/Namskuy/friday-deploy-tier1715/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/Namskuy/friday-deploy-tier1715/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)

Bounty: https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5

One line: the funniest one-liner about deploying code on a Friday,
capped at 140 characters. Tier-check improvement entry: the previous
line scored 510473 at rank 1878, so this version replaces a three-part
pun chain with a confession, concrete damage, and a callback punchline.

> Friday 4:58 I wrote, approved and quietly deployed my PR; checkout died, and Priya listed all three of us as separate postmortem witnesses.

## Run

Node 22 or later, no dependencies:

```sh
node main.ts
```

Writes the line (139 characters, single line, no trailing newline) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`.

## How it was chosen

A 30 → 12 → 6 → 3 → 1 funnel (see `FUNNEL.md`), with the previous entry
as control and manual pairwise comparison against rank-1 winner texts of
similar finished Friday-deploy campaigns. Honest note: no Antigravity
verdict was used — its quota was exhausted (429) at build time, so the
pairwise gate was judged by hand and is recorded in `FUNNEL.md`.
