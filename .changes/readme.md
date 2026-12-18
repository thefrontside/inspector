# Change files

For a PR that should ship to npm, add a Markdown file in this directory.
Choose `patch` for a backwards-compatible fix, `minor` for a
backwards-compatible feature, or `major` for a breaking change. Use a
descriptive filename and write the summary for users reading the changelog.

For example, `recording-fix.md` could contain the following.

```markdown
---
"@effectionx/inspector": patch
---

Fix loading recordings from the home screen.
```

Covector reports planned version bumps on pull requests. See the
[release guide](../CONTRIBUTING.md#releasing) for what happens after merging.
