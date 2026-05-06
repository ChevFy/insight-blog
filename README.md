# Insight-Blog v0.9

Insight-Blog is a modern blog platform built with Next.js for publishing, browsing, and managing articles. It supports authenticated users, category-based browsing, post creation, author profiles, cover image uploads, and responsive card-based layouts for desktop and mobile.

## What It Can Do

- Browse featured posts and the full blog feed
- Filter posts by category
- Paginate the post list
- Read individual post pages
- Sign in with Google or email/password
- View author profile pages
- Create new posts and save drafts
- Upload and crop cover images before publishing
- Support light/dark theme switching
- Use responsive layouts for mobile and desktop

## Tech Stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Prisma](https://www.prisma.io/)
- PostgreSQL
- [NextAuth v5](https://authjs.dev/)
- [Supabase Storage](https://supabase.com/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Lucide React](https://lucide.dev/)
- [Zod](https://zod.dev/)
- [Argon2](https://github.com/ranisalt/node-argon2)

## Getting Started

### Prerequisites

- Node.js 18+ or newer
- pnpm
- PostgreSQL database
- Supabase project for image storage
- Google OAuth credentials if you want Google sign-in

### Environment Variables

Create a `.env` file in the project root and set the required values:

```env
DATABASE_URL=
DIRECT_URL=
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_BUCKET=post-covers
```

### Install Dependencies

```bash
pnpm install
```

### Generate Prisma Client

```bash
pnpm exec prisma generate
```

### Run Database Migrations

```bash
pnpm exec prisma migrate dev
```

### Seed Sample Posts

If you want sample content in the database, run:

```bash
node prisma/seed.js
```

### Start the Development Server

```bash
pnpm dev
```

Then open:

```text
http://localhost:3000
```

## Available Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## Main Features by Area

### Home Page

- Hero section
- Featured posts grid
- Floating action button
- Responsive navigation and footer

### Blog Feed

- Displays posts as large cards
- Category filtering
- Pagination
- Dedicated post detail pages

### Auth and Profiles

- Google sign-in
- Credentials-based sign-in
- User profile pages
- Session-aware navigation

### Post Creation

- Form for title, category, excerpt, and content
- Draft saving
- Cover image upload and crop workflow
- Publish flow connected to the database

## Project Notes

- Prisma is used as the database layer and schema source of truth.
- Cover images are stored through Supabase Storage.
- The UI is built with a component-first approach using Tailwind CSS and shadcn/ui.
- The app uses the Next.js App Router structure.

## Folder Overview

- `app/` - routes, pages, actions, and API handlers
- `components/` - reusable UI and feature components
- `lib/` - shared helpers, Prisma client, data, and Supabase utilities
- `prisma/` - Prisma schema and seed script
- `public/` - static assets

## License

No license has been specified yet.