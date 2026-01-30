# DDZIM Avant-Garde Website

Modern React + Tailwind + Framer Motion build for a high-performance agency feel.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Fly.io (static via Docker)

```bash
fly launch --now
```

Fly will build the included `Dockerfile` and serve the `dist/` output with Nginx.
