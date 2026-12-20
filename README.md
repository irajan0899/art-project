# Harpreet Kaur — Artist Portfolio & Online Art Gallery

Professional artist portfolio, contemporary online art gallery, and independent CMS built with **React.js (Vite)** and **Node.js (Express + MongoDB)**.

## Project Structure

- `client/` — React.js frontend (public gallery pages + mobile-friendly admin dashboard)
- `server/` — Node.js / Express REST API (auth, artworks, collections, exhibitions, CMS content, enquiries, SEO sitemap, optional payment stub)
- `docs/` — API overview, setup, and handover documentation

## Quick Start

1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. Copy environment variables:
   ```bash
   cp server/.env.example server/.env
   ```
3. Run backend and frontend (in separate terminals):
   ```bash
   npm run dev:server
   npm run dev:client
   ```

See [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) and [docs/API_OVERVIEW.md](docs/API_OVERVIEW.md) for details.
