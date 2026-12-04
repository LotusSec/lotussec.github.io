# Custódio — Personal Portfolio

A simple monochromatic Next.js portfolio.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Structure

- `src/app` — App Router pages, metadata and global styles
- `src/components` — reusable navigation, project and visual components
- `src/data/portfolio.ts` — projects and contact links

## Configuration

Update shared portfolio information in `src/data/portfolio.ts`. Projects, focus areas, stack and contact links all live there.

## Deploy

The site is exported as static files (`output: "export"` in `next.config.ts`) and published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

The repository must be named `custodio-osint.github.io` so the site is served from the root URL: https://custodio-osint.github.io
