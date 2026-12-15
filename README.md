<h1 align="center">PTMI</h1>

<p align="center">
  <strong>Patient Treatment Management Interface</strong>
</p>

<p align="center">
  A responsive interface for managing sample treatment records with React, Express and SQLite.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=111827" />
  <img alt="JavaScript" src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111827" />
  <img alt="Vite" src="https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="CSS" src="https://img.shields.io/badge/-CSS-663399?style=flat-square&logo=css&logoColor=white" />
</p>

## Quick start

Use Node.js 24.21 or 26 with npm. In the project directory run:

```bash
npm ci
npm run server
```

Leave the API running on `http://127.0.0.1:3001`. Open a second terminal in the same directory.

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Usage

Choose a treatment type to filter the six sample records and see the matching count. Each card shows the treatment ID, type, name and start date. Cards scroll horizontally on narrow screens and appear in two columns on desktop.

Use Add Treatment to save all four fields. IDs are unique and remain fixed during editing. Choose Edit to update a card or Delete to remove it after confirmation. The local database in `server/ptmi.sqlite` starts with six examples and persists across restarts. Use fictional data only.

## Development

Vite proxies `/api` to Express. The test suite covers dates, HTTP requests, validation and persistence using isolated databases.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run server` | Initialise SQLite and start the API. |
| `npm test` | Run the tests. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally after running `npm run build`. |

See [the React components](src/components/), [API routes](server/routes/treatments.js) and [schema and seed data](server/sql/).

GitHub Actions runs the tests and production build on pushes to `main`.

## License

Licensed under the [MIT License](LICENSE).
