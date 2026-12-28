---
"@effectionx/inspector": patch:bug
---

When run through `npx`, we need to adjust how the `--import` resolves. Try through `npx` cache if it doesn't resolve through `node_modules`.
