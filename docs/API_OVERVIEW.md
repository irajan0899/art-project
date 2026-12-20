# API Overview

Base URL (local development): `http://localhost:5000/api/v1`

## Public Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Server health check |
| `GET` | `/artworks` | List published artworks (filters: `medium`, `collection`, `status`, `category`, `featured`) |
| `GET` | `/artworks/:slug` | Get single artwork details + related artworks |
| `GET` | `/collections` | List published art collections/series |
| `GET` | `/collections/:slug` | Get collection details with its artworks |
| `GET` | `/exhibitions` | List exhibitions, selections, and awards |
| `GET` | `/content` | Get public site content (bio, statement, contact info, hero, legal pages) |
| `POST` | `/enquiries` | Submit artwork, commission, gallery, or general enquiry (rate-limited + honeypot) |
| `GET` | `/sitemap.xml` | Dynamic XML sitemap for search engines |

## Admin Endpoints (Protected — JWT HTTP-only Cookie)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Admin sign in |
| `POST` | `/auth/logout` | Admin sign out |
| `GET` | `/auth/me` | Verify active admin session |
| `POST` / `PATCH` / `DELETE` | `/admin/artworks(/:id)` | Create, edit, update status (`upcoming`/`available`/`sold`), delete artworks |
| `POST` / `PATCH` / `DELETE` | `/admin/collections(/:id)` | Manage art series / collections |
| `POST` / `PATCH` / `DELETE` | `/admin/exhibitions(/:id)` | Manage exhibitions and awards |
| `PATCH` | `/admin/content` | Update bio, artist statement, contact info, SEO, legal content |
| `GET` / `PATCH` | `/admin/enquiries(/:id)` | View and update enquiry/commission status (`new`/`replied`/`accepted`/`declined`/`archived`) |
| `GET` / `PATCH` | `/admin/orders(/:id)` | *(Phase 4)* Manage direct online purchase orders |
