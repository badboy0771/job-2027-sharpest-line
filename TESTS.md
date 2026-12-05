# Tests

Local verification of `main.ts` (Node v24.22.1; the grader runs Node 22.23.4,
which also runs TypeScript directly).

## Runs

```sh
node main.ts
# wrote 133 characters (135 bytes, 1 sentence) to /output/entry.txt
node main.ts
# wrote 133 characters (135 bytes, 1 sentence) to /output/entry.txt
```

## Determinism

Both runs produced byte-identical output:

- sha256 run 1: `fb6effad404525827358384475625ba0a3c525bbb19b42887c935dc4c8b85eb9`
- sha256 run 2: `fb6effad404525827358384475625ba0a3c525bbb19b42887c935dc4c8b85eb9`
- `cmp` run 1 vs run 2: identical

## Gate checks (verified on `/output/entry.txt`)

- Characters: 133 (gate: 1–140) — pass
- Bytes: 135 (the em dash is 3 bytes in UTF-8)
- UTF-8: valid
- Only whitespace: no
- Sentences: exactly 1 (one terminal period, at the end) — pass
- Trailing newline / extra whitespace: none

## Entry text

> By 2027 my coding agent will ship the feature, approve its own pull request, and bill me for the GPU — I just click the green button.
