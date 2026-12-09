# doreydan.github.io

My portfolio site: <https://doreydan.github.io>

## How it's built

- **Astro** renders every page to static HTML. The only JavaScript is a small script for the dark mode button.
- **Projects are content.** Each one is a Markdown file in `src/content/projects/` with a typed schema (`src/content.config.ts`). A missing or malformed field fails the build.
- **Personal details** (links, CV, email) live in `src/site.ts`. A link set to `null` is left off the page.
- **Plain CSS** with custom properties (`src/styles/global.css`) and one self-hosted variable font, Schibsted Grotesk.

## Deploy

`.github/workflows/deploy.yml` runs on every push and pull request:

1. `npm ci`
2. `npm run check`: Astro and TypeScript type-check
3. `npm run build`
4. On `main` only: upload `dist/` and deploy it to GitHub Pages. Pull requests are built but never deployed, and only the deploy job gets Pages write rights.

**Rollback:** revert the bad commit on `main` (`git revert <sha>` and push). The workflow redeploys the previous state.

## Run it locally

Needs Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check
npm run build    # output in dist/
```

## Add a project

Create `src/content/projects/<slug>.md` with the front matter fields from `src/content.config.ts`. Set `featured: true` to show it under "Selected work". `order` sets the position.
