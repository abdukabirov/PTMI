# PTMI

**Patient Treatment Management Interface**

Version: 1.0.0

PTMI is a responsive, client-side interface for browsing sample treatment records. Users can filter records by treatment type and preview treatment details in a form. Form entries are not saved or added to the record list.

## Features

- Browse six sample treatment records, including each record's ID, type, name and start date.
- Filter records by treatment type and see the number of matching results.
- Enter treatment details, receive validation when a field is missing, and preview a completed entry.
- Clear the form and preview.
- Use a responsive layout with horizontally scrollable treatment cards on smaller screens and a two-column layout on desktop.

## Technology

- React 19
- Vite 8
- JavaScript ES modules and CSS
- Node.js built-in test runner

## Getting started

### Prerequisites

- Node.js 24.15 or later
- npm, included with Node.js

### Install and run

```bash
git clone https://github.com/abdukabirov/PTMI.git
cd PTMI
npm ci
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm test` | Run the Node.js test suite. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally; run `npm run build` first. |

## Project structure

```text
src/
  App.jsx                    Application layout and treatment-type filtering
  components/                Header, filter, record list, cards and entry form
  data/treatments.js         Six sample treatment records
  utils/formatDate.js        ISO date display formatting
  index.css                  Responsive application styles
  main.jsx                   React application entry point
tests/
  formatDate.test.js         Date-formatting tests
scripts/
  update-release-files.mjs   Synchronise the README version during releases
```

## Data and configuration

The records are defined in `src/data/treatments.js`. There is no backend, API, database or persistence layer. Entries submitted through the form are only displayed in the current page state. The application does not require environment variables.

## Development and testing

Run `npm test` and `npm run build` before submitting changes. The test suite uses Node.js's built-in test runner; no separate test framework is required. There is no lint script configured.

## Releases

PTMI uses Conventional Commits and semantic-release to determine Semantic Versioning updates. A push to `main` runs tests and a production build before semantic-release creates a version tag and GitHub Release. Release commits update `package.json`, `package-lock.json`, this README version field and [CHANGELOG.md](CHANGELOG.md). The package is not published to npm.

See [CONTRIBUTING.md](CONTRIBUTING.md) for commit conventions and [CHANGELOG.md](CHANGELOG.md) for release history.
