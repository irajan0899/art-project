# Setup Guide

## Prerequisites

- **Node.js** v18+
- **npm** v9+
- **MongoDB** (local instance or MongoDB Atlas free tier)
- **Cloudinary** account (optional for local dev; recommended for production image optimization)

## Local Setup

1. Clone or open the repository root (`HarpreetArt`).
2. Install frontend and backend packages:
   ```bash
   npm run install:all
   ```
3. Configure `server/.env` from `server/.env.example`.
4. (Once implemented) Run the seed script to create the 4 initial collections and an admin user:
   ```bash
   npm run seed
   ```
5. Start the dev servers:
   - Backend: `npm run dev:server` (default `http://localhost:5000`)
   - Frontend: `npm run dev:client` (default `http://localhost:5173`)

## Ownership & Production Notes

- Domain, hosting, MongoDB Atlas cluster, Cloudinary account, email SMTP, and payment gateway accounts should all be registered under the artist's ownership.
- Automated backups can be configured via `server/scripts/backup.js` and/or MongoDB Atlas scheduled snapshots.
