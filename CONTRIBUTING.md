# Contributing

## Commit messages

Use Conventional Commits with a concise, imperative summary:

`<type>(<scope>): <summary>`

Use only these types:

- Release-facing: `feat`, `fix`, `perf`, `revert`
- Internal (hidden from release notes): `refactor`, `docs`, `test`, `build`, `ci`, `style`, `chore`

Examples:

- `feat(patient-list): add status filtering`
- `fix(treatment-card): preserve selected patient`
- `perf(search): reduce repeated filtering`
- `revert(patient-list): restore previous sorting`
- `docs(contributing): explain commit conventions`

Mark breaking changes with `!` after the type or scope, and explain the impact
in a `BREAKING CHANGE:` footer:

```text
feat(api)!: remove the legacy patient field

BREAKING CHANGE: Clients must use the patientId field instead.
```
