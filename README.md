# stacked-pr

A demo repository showing a stack of dependent pull requests.

Each PR in the stack targets the branch below it, so reviewing them in order
shows one small, self-contained change at a time.

## The stack

| # | Branch | Base | Change |
|---|--------|------|--------|
| 1 | `01-project-scaffold` | `main` | package manifest + entrypoint |
| 2 | `02-tokenizer` | `01-project-scaffold` | tokenizer |
| 3 | `03-parser` | `02-tokenizer` | recursive-descent parser |
| 4 | `04-evaluator` | `03-parser` | AST evaluator |
| 5 | `05-cli` | `04-evaluator` | CLI wiring |
| 6 | `06-tests` | `05-cli` | test suite |
