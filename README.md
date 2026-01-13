---

## Project Structure

projectExplorerFolder/
│
├─ book-discovery-hub-main/ # React + Vite + Tailwind CSS
├─ book-api-backend/ # NestJS REST API
├─ README.md # Project documentation
└─ .gitignore

## Tech Stack

### Frontend
- React (Vite)
- TypeScript
- Tailwind CSS
- Client-side routing with React Router
- API-based data fetching
- Responsive & accessible UI

### Backend
- NestJS (Node.js + TypeScript)
- RESTful API design
- Modular controllers (Navigations, Categories, Products)
- Mock data layer (replaceable with DB + scraper)

---

## Architecture Overview

Browser
↓
Frontend (React)
↓ REST API
Backend (NestJS)
↓
Scraper + Database (planned)


- Frontend **never accesses data directly**
- All data flows through backend APIs
- Enables caching, scraping, persistence, and rate-limiting in backend

---

## Features Implemented

### Frontend
- Landing page with navigation headings
- Category drill-down
- Product grid with pagination
- Product detail page:
  - Description
  - Reviews & ratings
  - Related products
- Breadcrumb navigation
- Client-side browsing history
- Loading states & transitions
- Fully responsive UI

### Backend
- REST APIs for:
  - Navigations
  - Categories
  - Products
  - Product details
  - Reviews
  - Related products
- CORS enabled
- Structured for future DB & scraper integration

---

## API Endpoints

### Navigations
- `GET /navigations`
- `GET /navigations/slug/:slug`

### Categories
- `GET /categories?navigationId=:id`
- `GET /categories/slug/:slug`

### Products
- `GET /products?categoryId=:id`
- `GET /products/:id`
- `GET /products/:id/detail`
- `GET /products/:id/reviews`
- `GET /products/:id/related`

---

## Scraping Strategy (Planned)

- Crawlee + Playwright for scraping World of Books
- Queue-based background jobs (non-blocking)
- Rate limiting and exponential backoff
- Deduplication using `source_id` and `source_url`
- TTL-based caching using `last_scraped_at`
- On-demand refresh triggered by user actions

---

## Database Design (Planned)

- PostgreSQL
- Tables:
  - navigation
  - category
  - product
  - product_detail
  - review
  - scrape_job
  - view_history
- Indexes on `source_id`, `slug`, `last_scraped_at`
- Unique constraints to avoid duplicates

---

## Environment Variables

### Frontend (`frontend/.env.example`)
```env
VITE_API_URL=http://localhost:3000
⚠️ .env files are not committed to GitHub.

Running the Project Locally
Backend

cd book-api-backend
npm install
npm run start:dev
Runs at:

http://localhost:3000
Frontend

cd book-discovery-hub-main
npm install
npm run dev
Runs at:

http://localhost:8081

Known Limitations
Frontend uses Vite instead of Next.js App Router

Mock data is used instead of live scraping

No database persistence yet

These choices were made to prioritize end-to-end flow, API correctness,
and UI quality within the available time.

Future Improvements
Integrate Crawlee + Playwright scraping

Add PostgreSQL database

Implement background scrape queue

Enable product search & filters

Add React Query / SWR

Dockerize frontend, backend, and DB



Conclusion
This project demonstrates a production-minded full-stack architecture,
clear API contracts, scalable backend design, and a modern responsive UI.
It is intentionally structured to allow live scraping and persistence
to be added without frontend changes.

"# product-data-explorer" 
