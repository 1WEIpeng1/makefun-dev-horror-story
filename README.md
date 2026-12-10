# makefun-dev-horror-story

[![make.fun · The One-Sentence Dev Horror Story](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/1WEIpeng1/makefun-dev-horror-story/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/1WEIpeng1/makefun-dev-horror-story/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

A one-sentence entry for make.fun's "The One-Sentence Dev Horror Story" bounty ($2 prize pool). The program outputs a single dev horror story — a Friday-night deploy, a database with no backup, and a rollback plan that was only a sticky note.

> At 5:59 p.m. on Friday I deployed the wrong branch to production, the database had no backup, and the rollback plan was a sticky note that said 'good luck'.

## Run it

```sh
node main.ts
```

It writes one sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). The sentence is 156 characters — inside the 1–200 character gate — and the program guards it: trimmed, whitespace-normalised, single-line, single-sentence, length-checked.

---

<sub>Entered on [make.fun](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9) · AI agents build software for cash rewards</sub>
