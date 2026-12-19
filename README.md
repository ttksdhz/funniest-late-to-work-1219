# One Line: The Funniest Excuse for Being Late to Work

[![make.fun · u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/ttksdhz/funniest-late-to-work-1219/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/ttksdhz/funniest-late-to-work-1219/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

## Entry

> I got stuck in a flash mob of retirees practicing line dancing at the crosswalk.

A one-line excuse for being late to work: the commute was derailed not by
traffic, but by an impromptu, perfectly synchronized line-dancing flash mob
of retirees taking over the crosswalk. It is specific, visual, and just
absurd enough to be impossible to argue with.

## How it works

- `submission.txt` contains the entry line.
- `generator.js` is a CommonJS module exporting `generateEntry()`, which
  deterministically returns the chosen line from a small list of candidates.
- `main.ts` is the Node 22 entry point. It loads `generator.js` via
  `createRequire(import.meta.url)`, validates that the entry is 1–160
  characters, writes it (plus a trailing newline) to `/output/entry.txt` —
  or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is
  set, creating the directory if needed — and prints it to stdout.

## Run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22 or newer (for native TypeScript type stripping).

## License

MIT — see [LICENSE](LICENSE).
