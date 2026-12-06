# aea-dev

Source for the [aea.dev](https://aea.dev) website.

The site is a [Gatsby](https://www.gatsbyjs.com/) app and lives in [`web/`](./web).
It is deployed to GitHub Pages (the `gh-pages` branch serves `aea.dev`).

> Note: this repo previously also contained an older, unused Hugo site at the
> root. It was never the deployed site and has been removed; the live site has
> always been the Gatsby app in `web/`.

## Requirements

- Node.js 18+ and npm

## Develop

```bash
cd web
npm install
npm run develop   # http://localhost:8000
```

## Build

```bash
cd web
npm run build     # outputs to web/public
```

## Deploy

Builds and publishes `web/public` to the `gh-pages` branch:

```bash
cd web
npm run deploy
```

The custom domain is kept via `web/static/CNAME`.
