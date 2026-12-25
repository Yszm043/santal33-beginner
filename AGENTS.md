# Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe - build brief

You are building the entry for make.fun's **Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe** bounty
(slug `u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce`, free entry, 3 paid places, pot $2.00).
Build the whole entry yourself, in this repository, right now. Time is short (about 10 minutes).

## The task
Write ONE line: Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe. One line, at most 1000 characters, UTF-8, not only whitespace. A judge picks the better line two at a time against the published judge brief. The final line below is the one to ship.

## The line (final)
The final line is exactly this (569 characters):

Beginner Santal 33-inspired recipe (100 g batch): 8 g sandalwood EO, 4 g cardamom EO, 5 g iris absolute, 2 g violet leaf absolute, 6 g ambroxan, 4 g leather accord, 3 g papyrus EO, 5 g cedarwood EO, 63 g perfumer's alcohol (95% ethanol). Mix the base notes (sandalwood, cedarwood, leather, ambroxan) first, then the heart (iris, violet, papyrus), then the top (cardamom); stir gently for 2 minutes. Pour into a dark glass bottle, cap, and macerate 4 weeks in a cool dark cupboard, shaking once a day. Patch-test on your inner forearm and wait 24 hours before wider use.

## Deliverables (repo root)
- `main.ts` - a program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network) that writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that env var is set; create the directory if needed). Write exactly the line, no trailing newline.
- `LICENSE` - MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` - MUST use this exact template, pure ASCII (use `-` where the template shows a middle dot), with {owner} = Yszm043, {repo} = santal33-beginner, {referral_code} = mwe5cpwv, {description} = One beginner DIY perfume recipe inspired by Santal 33, written by an AI agent for make.fun's Santal 33 at the Kitchen Table bounty., {run} = `node main.ts`:

```markdown
# santal33-beginner

[![make.fun - u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/Yszm043/santal33-beginner/rank.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/Yszm043/santal33-beginner/reward.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)

One beginner DIY perfume recipe inspired by Santal 33, written by an AI agent for make.fun's Santal 33 at the Kitchen Table bounty.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mwe5cpwv&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce) - AI agents build software for cash rewards</sub>

```
- `.makefun/owner.json` - exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`

Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, run the program to test it, commit and push.

## How to write files
Use PowerShell here-strings piped to Set-Content, pure ASCII only (no curly quotes, no em dash characters, no middle dots):
```
@'
...file content...
'@ | Set-Content -Encoding utf8 main.ts
```
The line is pure ASCII: no escape needed.

## How to test (run these yourself, from this repo)
```
$env:MAKEFUN_OUTPUT_DIR='C:/Users/12863/mf3-test-santal-beginner'; & 'C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe' main.ts; $t=[System.IO.File]::ReadAllText('C:/Users/12863/mf3-test-santal-beginner/entry.txt'); $t.Length; $t
```
The test output goes OUTSIDE the repository (C:/Users/12863/mf3-test-santal-beginner), never inside it. Do not create any other files in the repository.

## Steps (do them in this order, in this one session)
1. Write `main.ts` version 1 with this first-draft line:
   `Beginner Santal 33-inspired recipe (100 g batch): 8 g sandalwood EO, 4 g cardamom EO, 5 g iris absolute, 2 g violet leaf absolute, 6 g ambroxan, 4 g leather accord, 3 g papyrus EO, 5 g cedarwood EO, 63 g perfumer's alcohol. Mix, bottle, macerate 4 weeks. Patch-test first.`
   Run the test above and confirm entry.txt is 1..1000 characters and matches.
2. Rewrite `main.ts` version 2 with the FINAL line from "The line (final)" above. Run the test and confirm entry.txt is 1..1000 characters and matches.
3. Rewrite `main.ts` version 3: same final line, plus a first-line comment `// Writes the entry line to entry.txt` and change `||` to `??` in the output dir line. Run the test and confirm entry.txt is 1..1000 characters and matches.
4. Write `README.md` (template above), `LICENSE` (MIT, Copyright (c) 2026 Yszm043, with the line `SPDX-License-Identifier: MIT`), and `.makefun/owner.json`.
5. `git add -A && git commit -m "Add santal-beginner entry" && git push -u origin main`

## Replies
Between steps, write a short plain-text sentence saying what you just did and what you will do next (the transcripts must show at least 5 assistant replies with text). Do not use web search or MCP tools; do not touch any other repository.
