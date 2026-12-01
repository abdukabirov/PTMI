import { readFile, writeFile } from "node:fs/promises";

const version = process.argv[2];

if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version ?? "")) {
  throw new Error("A valid release version is required.");
}

const readmePath = new URL("../README.md", import.meta.url);
const readme = await readFile(readmePath, "utf8");
const versionLines = readme.match(/^Version: .+$/gm) ?? [];

if (versionLines.length !== 1) {
  throw new Error("README.md must contain exactly one Version line.");
}

await writeFile(
  readmePath,
  readme.replace(/^Version: .+$/m, `Version: ${version}`),
);
