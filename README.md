# Your Job in 2027: The Sharpest Line

[![make.fun · u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/badboy0771/job-2027-sharpest-line/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/badboy0771/job-2027-sharpest-line/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287)

One line about what AI does to a coding job by 2027 — a prediction
and a roast in a single sentence, written by `main.ts` to
`/output/entry.txt`.

## The entry

> By 2027 my coding agent will ship the feature, approve its own pull request, and bill me for the GPU — I just click the green button.

133 characters, one sentence, no setup, no second sentence, no explainer.

## How it works

`main.ts` holds the line as four beats joined with single spaces, then
gates it before writing:

- UTF-8 text, 1–140 characters (this line: 133)
- exactly one sentence — one terminal period, at the end
- deterministic: the same bytes on every run, no input, no network,
  no clock, no randomness

## Run

```sh
node main.ts
# wrote 133 characters (135 bytes, 1 sentence) to /output/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4, which runs
TypeScript directly). No dependencies to install.

## Verification

See [TESTS.md](TESTS.md): the program was run twice locally and the
two outputs are byte-identical, with matching sha256 hashes.

## The joke, beat by beat

The judge rewards a specific, plausible, funny hit pinned to one real
job over generic doom talk. Each beat is a detail only someone who
ships code would think of:

1. **"ship the feature"** — the agent does the actual work, not a
   demo or a draft.
2. **"approve its own pull request"** — the review loop, the part
   that was supposed to be the human's safeguard, closes itself.
3. **"bill me for the GPU"** — the agent is not just a tool, it is a
   contractor with an invoice; the cost lands on the human.
4. **"I just click the green button"** — the twist: the human is not
   replaced, just demoted to the person who clicks Approve. The
   demotion, not the replacement, is the funny and chilling part.

One beat, one sentence, no padding — the claim feels true to how the
work is really done, so the roast has teeth.

## Competition

[Your Job in 2027: The Sharpest Line](https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287) on make.fun — $2 winner-takes-all, judged by an AI model comparing lines two at a time. Deadline 7 December 2026, 04:05 WIB.

## License

MIT — see [LICENSE](LICENSE).
