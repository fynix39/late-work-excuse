# BlameRoute — late-work-excuse

[![make.fun](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/fynix39/late-work-excuse/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/fynix39/late-work-excuse/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

Entry for the make.fun bounty "One Line: The Funniest Excuse for Being Late
to Work". The published judge brief asks for an App Store description, so
this entry is the store listing for **BlameRoute**, an app that turns a
delayed commute into a boss-ready one-line excuse: it checks live traffic,
weather, and transit delays, drafts a funny line in a professional,
sheepish, or shameless tone, saves favorites, and sets smart alarms that
learn your route.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the 431-character listing text to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), mode 0644, then reads it back and verifies it
is byte-identical and exactly 431 characters. Node standard library only;
deterministic, with no network, randomness, clock, or input.
