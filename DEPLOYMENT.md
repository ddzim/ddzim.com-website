# DDZIM.com Website - Deployment Guide

This guide explains how to deploy and configure the ddzim.com website.

## Tech Stack

- **Frontend**: React 19 + Vite + Tailwind CSS v4 + Framer Motion
- **Server**: Nginx (Alpine) with security headers
- **Hosting**: Fly.io (or any Docker-compatible platform)
- **Domain**: ddzim.com

---

## Local Development

### Prerequisites

- Node.js 20+
- npm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The site runs at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

---

## Deployment to Fly.io

### Prerequisites

1. Install Fly CLI: https://fly.io/docs/hands-on/install-flyctl/
2. Create a Fly.io account and login:
   ```bash
   fly auth login
   ```

### First-Time Setup

```bash
# Launch new app (creates fly.toml)
fly launch --name your-app-name --region fra

# Or use existing fly.toml and deploy
fly deploy
```

### Subsequent Deployments

```bash
fly deploy
```

### Fly.io Configuration

The `fly.toml` file contains:

```toml
app = 'ddzim-ppc'
primary_region = 'fra'

[build]

[http_service]
  internal_port = 80
  force_https = true
  auto_stop_machines = 'stop'
  auto_start_machines = true
  min_machines_running = 0
  processes = ['app']

[[vm]]
  memory = '256mb'
  cpu_kind = 'shared'
  cpus = 1
```

---

## Domain Configuration

### Option 1: Fly.io Custom Domain

1. Add certificate:
   ```bash
   fly certs create ddzim.com
   fly certs create www.ddzim.com
   ```

2. Get the Fly.io IP addresses:
   ```bash
   fly ips list
   ```
   
   You'll get:
   - IPv4: e.g., `66.241.124.94`
   - IPv6: e.g., `2a09:8280:1::1:ef77`

3. Configure DNS at your registrar:

   | Type  | Host | Value                    |
   |-------|------|--------------------------|
   | A     | @    | `<fly-ipv4-address>`     |
   | AAAA  | @    | `<fly-ipv6-address>`     |
   | A     | www  | `<fly-ipv4-address>`     |
   | AAAA  | www  | `<fly-ipv6-address>`     |

4. Verify certificates:
   ```bash
   fly certs check ddzim.com
   ```

### Option 2: Other Hosting Platforms

If deploying elsewhere (Vercel, Netlify, etc.):

1. Build the site: `npm run build`
2. Deploy the `dist/` folder
3. Configure DNS to point to the platform's servers

---

## Security Headers

The `nginx.conf` file includes security headers:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy` (restricts sources for scripts, styles, images)

---

## Project Structure

```
├── src/
│   ├── App.jsx          # Main React component
│   ├── main.jsx         # Entry point
│   ├── styles.css       # Tailwind imports + global styles
│   └── data/
│       └── content.json # All website content (text, URLs, etc.)
├── public/
│   └── assets/          # Images, logos, etc.
├── Dockerfile           # Docker build config
├── nginx.conf           # Nginx server config with security headers
├── fly.toml             # Fly.io deployment config
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.cjs  # Tailwind CSS configuration
└── postcss.config.cjs   # PostCSS configuration
```

---

## Updating Content

All website text, links, and content are in `src/data/content.json`. Edit this file to update:

- Hero section text
- Product listings and prices
- Course curriculum topics
- FAQ questions/answers
- Social links
- Navigation URLs

### Important URLs

Most product/course links point to:
- **Teachable**: `https://courses.ddzim.me/...`
- **Free training**: `https://secrets.ddzim.me/...`

Update these in `content.json` if the URLs change.

---

## GitHub Repository

The code is hosted at: https://github.com/ddzim/ddzim.com-website

### Cloning

```bash
git clone git@github.com:ddzim/ddzim.com-website.git
cd ddzim.com-website
npm install
```

---

## Shutting Down Fly.io

To take the site offline:

```bash
# Scale to 0 machines (stops billing, keeps app)
fly scale count 0

# Or destroy the app entirely
fly apps destroy ddzim-ppc --yes
```

---

## Environment Variables

This is a static site - no environment variables are required for the frontend.

The `.env` file in the repo contains API keys for other services (IONOS DNS, etc.) but these are NOT used by the website itself.

---

## Support

For questions about the codebase, refer to:
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Vite: https://vitejs.dev
- Fly.io: https://fly.io/docs
- Framer Motion: https://www.framer.com/motion/
