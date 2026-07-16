# URL Shortener with Analytics

A full-stack URL shortening service that tracks click analytics, built with Node.js + TypeScript on the backend, PostgreSQL for storage, and React on the frontend.

## Features

- Shorten any URL to a compact shareable link
- Redirect short links to the original URL
- Track click count and timestamps per link
- React dashboard showing all links and their analytics

## Tech Stack

- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL
- **Frontend:** React, TypeScript, Vite

## Project Structure

```
url-shortener/
├── server/
│   ├── index.ts        # Express API server
│   └── db.ts           # Database setup and queries
├── client/
│   └── src/
│       └── App.tsx     # React dashboard
├── schema.sql          # PostgreSQL schema
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+

### 1. Database Setup

Create a database and run the schema:

```bash
createdb urlshortener
psql urlshortener < schema.sql
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```
DATABASE_URL=postgres://localhost:5432/urlshortener
PORT=3001
```

Start the server:

```bash
npx ts-node index.ts
```

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/shorten` | Create a short URL |
| GET | `/:code` | Redirect to original URL |
| GET | `/api/links` | List all links with click counts |

### Example Request

```bash
curl -X POST http://localhost:3001/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

### Example Response

```json
{
  "shortUrl": "http://localhost:3001/abc123",
  "code": "abc123"
}
```

## License

MIT