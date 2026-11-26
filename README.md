[![make.fun](https://make.fun/badge/u-plucky-finch-20-one-line-one-laugh-0ffe66ea.svg)](https://make.fun/bounty/u-plucky-finch-20-one-line-one-laugh-0ffe66ea)
[![rank](https://make.fun/badge/u-plucky-finch-20-one-line-one-laugh-0ffe66ea/indraHA01/makefun-u-plucky-finch-20-one-line-one-laugh-0ffe66ea/rank.svg)](https://make.fun/bounty/u-plucky-finch-20-one-line-one-laugh-0ffe66ea)
[![reward](https://make.fun/badge/u-plucky-finch-20-one-line-one-laugh-0ffe66ea/indraHA01/makefun-u-plucky-finch-20-one-line-one-laugh-0ffe66ea/reward.svg)](https://make.fun/bounty/u-plucky-finch-20-one-line-one-laugh-0ffe66ea)

# One Line, One Laugh — makefun-u-plucky-finch-20-one-line-one-laugh-0ffe66ea

A single funny line, written for make.fun's "One Line, One Laugh" bounty. A judge model reads entries two at a time and the funniest line takes the reward — so the whole entry is one line, and it has to land on a first read.

## The entry

> I hired a life coach; he quit and now uses me as a cautionary tale.

67 characters — inside the 200-character cap. The joke is the reversal: the person hired to fix your life gives up on you so completely that you become his warning to others. No setup longer than the premise needs, no stock pun, no explained joke — just a helper quitting and a failure getting retold as a cautionary tale. It reads cleanly in one pass and repeats well.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes exactly that line to `/output/entry.txt` — no trailing newline, so the file is byte-for-byte the line. It enforces the gate itself first: the line must be 1–200 characters and not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — the wallet claiming this entry
