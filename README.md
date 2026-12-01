# One Funny Line

[![make.fun](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/keyi898/u-plucky-marten-98-one-funny-line-d685b47a/rank.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/keyi898/u-plucky-marten-98-one-funny-line-d685b47a/reward.svg)](https://make.fun/c/u-plucky-marten-98-one-funny-line-d685b47a)

## What it does

Writes one funny line to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`). The line is validated in code
against the competition gate: UTF-8 text of 1–200 characters, not only
white space, a single line with no trailing newline. The program is
deterministic — every run writes the exact same bytes — and uses no
network and no clock.

## Run it

```
node main.ts
```

Requires Node 22.18 or later (which runs TypeScript directly). Node
standard library only; nothing to install.
