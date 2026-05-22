import fs from "fs";
import path from "path";

const isDev = process.env.NODE_ENV !== "production";
const VITE_PORT = process.env.VITE_PORT ?? "5173";

function devAssets(): string {
  return `<script type="module" src="http://localhost:${VITE_PORT}/@vite/client"></script>
    <script type="module" src="http://localhost:${VITE_PORT}/resources/js/app.ts"></script>`;
}

function prodAssets(): string {
  const manifestPath = path.resolve(process.cwd(), "public/build/.vite/manifest.json");

  if (!fs.existsSync(manifestPath)) {
    throw new Error("Production manifest not found. Run `npm run build:client` first.");
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8")) as Record<
    string,
    { file: string; css?: string[] }
  >;

  const entry = manifest["resources/js/app.ts"];
  if (!entry) throw new Error("Entry point not found in manifest.");

  const cssLinks = (entry.css ?? [])
    .map((href) => `<link rel="stylesheet" href="/build/${href}">`)
    .join("\n    ");

  return `${cssLinks}
    <script type="module" src="/build/${entry.file}"></script>`;
}

// Inertia v3 expects page data in a <script data-page="app" type="application/json"> tag
export function renderHtml(pageJson: string): string {
  const assets = isDev ? devAssets() : prodAssets();

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Todo App</title>
    ${assets}
  </head>
  <body>
    <div id="app"></div>
    <script data-page="app" type="application/json">${pageJson}</script>
  </body>
</html>`;
}
