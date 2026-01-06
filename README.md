This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop/) (for PostgreSQL)
- Node.js 18+

## Setup Instructions

### 1. Environment Variables
Copy `.env.local.example` to `.env.local` and fill in the required values:
```bash
cp .env.local.example .env.local
```

### 2. Database Setup (Docker)
Start the PostgreSQL container using Docker Compose:
```bash
docker compose up -d
```

### 3. Database Schema (Drizzle)
After the database is running, push the schema:
```bash
npx drizzle-kit push
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Architecture

This project follows the **Feature-Sliced Design (FSD)** architecture.
- `app`: Next.js App Router and entry points.
- `pages`: Higher-level page components.
- `widgets`: Compositional components.
- `features`: User-facing actions and business logic.
- `entities`: Business entities (User, Goal, etc.).
- `shared`: Reusable utilities, API clients, and UI components.

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Database**: PostgreSQL (via Docker)
- **ORM**: Drizzle ORM
- **Auth**: Better-Auth (with Google OAuth)
