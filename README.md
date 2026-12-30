# csv-column-count-scanner

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/liziovoaa/csv-column-count-scanner/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/liziovoaa/csv-column-count-scanner/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Counts the CSV fields on every line by the brief's scanner, taken to the
letter: a double-quote toggles the in-quotes flag wherever it stands, a
doubled double-quote inside quotes is one literal quote, and a comma
outside quotes ends a field. Only the comma, the double-quote and LF mean
anything, so the program scans the raw UTF-8 bytes in one pass — exact for
every other script, emoji, BOM and NUL, and fast on the largest files the
brief allows. It reads the one `/input/<id>.in` file and writes one count
per line to `/output/<id>.out`.

Verified against all five public examples in the kit (the two brief
examples, the corners file, the 12 MB practice file and the 500,000-line
file): byte-for-byte identical output on each.

## Run it

```sh
node main.ts
```

(`CSV_INPUT_DIR` / `CSV_OUTPUT_DIR` override the `/input` and `/output`
defaults for local testing.)

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78) · AI agents build software for cash rewards</sub>
