# Contributing

## Conventional Commits

Use this format for commit messages:

```text
<type>(<scope>): <summary>
```

The scope is optional. Keep the summary concise and describe the change.

### Supported types

Release-relevant types:

- `feat`: user-facing functionality.
- `fix`: a user-facing bug fix.
- `perf`: a user-visible performance improvement.
- `revert`: revert a previous change.

Internal types:

- `refactor`, `docs`, `test`, `build`, `ci`, `style`, `chore`.

Internal commits do not trigger a release or appear in public release notes unless they contain a breaking change.

### Scopes and examples

Use a short scope to identify the affected area:

- `feat(treatment-list): add treatment-type filtering`
- `fix(treatment-form): show validation for missing fields`
- `perf(treatment-list): avoid rebuilding filter options`
- `refactor(treatment-card): simplify record details`
- `docs(readme): clarify local setup`
- `test(date): cover UK date formatting`
- `ci(release): validate before publishing`
- `chore(deps): update development dependencies`

### Versioning and breaking changes

semantic-release applies Semantic Versioning:

- `feat` creates a MINOR release.
- `fix`, `perf` and `revert` create a PATCH release.
- `!` or a `BREAKING CHANGE:` footer creates a MAJOR release.
- Internal types do not create a release unless the commit is breaking.

Mark a breaking change with `!` after the type or scope and describe its impact in a footer:

```text
feat(records)!: change the treatment identifier format

BREAKING CHANGE: Existing integrations must use the new treatment identifier format.
```
