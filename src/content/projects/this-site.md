---
title: This site
summary: A static site built with Astro and deployed to GitHub Pages by GitHub Actions on every push to main.
kind: Website
stack: [Astro, TypeScript, CSS, GitHub Actions]
seam:
  where: .github/workflows/deploy.yml
  what: Every push is type-checked and built. Only a green build on main is deployed.
repo: https://github.com/DorEydan/DorEydan.github.io
order: 5
---

## How it's built

- **Astro** renders every page to static HTML at build time. The only JavaScript is a small script for the dark mode button.
- **Content as data.** Each project is a Markdown file with a typed schema, so a missing field fails the build instead of shipping a broken card.
- **Plain CSS** with custom properties and one self-hosted variable font. A dark theme follows the browser's setting, and a button overrides it.
- **GitHub Actions** type-checks and builds every push and pull request, and deploys `main` to GitHub Pages.

## Why so small

Recruiters read a portfolio on their phone in under a minute. A fast page with a few projects explained well does more than a large site with half its pages empty.
