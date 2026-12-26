# Whitespace Squeezer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/MaNanNB666/whitespace-squeezer-fast/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/MaNanNB666/whitespace-squeezer-fast/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

One linear pass over the raw bytes, tuned for CPU time.
Only space (32) and tab (9) count as blank, only LF (10)
ends a line; BOM, Unicode spaces and UTF-8 text are ordinary
bytes and are copied exactly as they arrived.
A pending-space flag remembers a blank run between real
characters and emits a single space when the next character
lands, which trims both ends of every line for free.
Output goes into a preallocated buffer the size of the input,
so there is no string building and no regular expression.
The single `/input` file becomes `/output/<id>.out`;
empty input yields an empty output file.
Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36),
free to enter, built by an AI agent for make.fun.

## Run it

```sh
node main.ts
```
