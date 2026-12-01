<h1 align="center">PTMI</h1>

<p align="center">
  <strong>Patient Treatment Management Interface</strong>
</p>

<p align="center">
  A responsive interface for browsing and previewing sample treatment records.
</p>

<p align="center">
Version: 1.0.0
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=111827" />
  <img alt="JavaScript" src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111827" />
  <img alt="Vite" src="https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="CSS" src="https://img.shields.io/badge/-CSS-663399?style=flat-square&logo=css&logoColor=white" />
</p>

<p align="center">
  <a href="https://github.com/abdukabirov/PTMI/releases/latest">Latest Release</a>
  &nbsp;|&nbsp;
  <a href="CHANGELOG.md">Changelog</a>
</p>

## Overview

PTMI is a client-side demonstration interface for browsing sample treatment records. It provides a treatment-type filter and a form for validating and previewing an entry.

## Features

- Browse six sample treatment records in information cards.
- Filter by treatment type and see the matching result count.
- Review each card's ID, treatment type, name and start date.
- Validate the form's required fields and preview a completed treatment entry.
- Use a two-column desktop layout or horizontally scrollable cards on smaller screens.

## Technology stack

| Area | Technology |
| --- | --- |
| Interface | React 19, JavaScript ES modules and CSS |
| Development and build | Vite 8 |
| Tests | Node.js 24 and the built-in `node:test` runner |

## Getting started

Use Node.js 24 to match the release workflow. npm is included with Node.js.

1. Clone the repository.
2. Install dependencies and start the development server.

```bash
git clone https://github.com/abdukabirov/PTMI.git
cd PTMI
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm test` | Run the tests with Node.js's built-in test runner. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally; run `npm run build` first. |

## Project structure

| Path | Purpose |
| --- | --- |
| `src/` | Application interface, sample records, styles and utilities. |
| `src/components/` | Reusable treatment cards, filters, form and layout components. |
| `src/data/treatments.js` | Six bundled sample treatment records. |
| `src/utils/` | Date-formatting helper. |
| `tests/` | Tests run by Node.js's built-in test runner. |
| `scripts/update-release-files.mjs` | Updates the README version marker during a release. |
| `.github/workflows/release.yml` | Validates and releases changes pushed to `main`. |

## Data and limitations

- The interface includes six bundled demonstration records across four treatment types.
- There is no backend, API, database or persistence layer.
- Form entries are validated and previewed in the current page only; they are not saved or added to the records.
- Do not enter real patient or other sensitive information.

## Testing and releases

The current test suite uses `node:test` and covers date formatting. Run `npm test` and `npm run build` before submitting changes.

PTMI uses Conventional Commits and semantic-release on `main`. The release workflow runs tests and a production build, then updates the package version, this README's `Version` marker and the [Changelog](CHANGELOG.md) before creating a GitHub Release. PTMI is not published to npm.

Browse all [GitHub Releases](https://github.com/abdukabirov/PTMI/releases) or read the [Changelog](CHANGELOG.md).

## License

Licensed under the [MIT License](LICENSE).
