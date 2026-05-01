# Insight Blog — Docs

คู่มือเทคโนโลยีที่ใช้ในโปรเจคนี้ — อ่านตามลำดับได้เลย

1. [Next.js เบื้องต้น](./01-nextjs.md)
2. [shadcn/ui เบื้องต้น](./02-shadcn-ui.md)
3. [lucide-react เบื้องต้น](./03-lucide-react.md)
4. [Prisma เบื้องต้น](./04-prisma.md)
5. [Auth.js (NextAuth v5) เบื้องต้น](./05-auth-js.md)

## Quick start

```bash
pnpm install
cp .env.example .env     # แล้วแก้ค่าใน .env
pnpm dlx prisma generate
pnpm dlx prisma migrate dev
pnpm dev
```

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui (style: `radix-nova`)
- lucide-react สำหรับ icons
- Prisma v6 + PostgreSQL (Supabase)
- Auth.js v5 (next-auth beta) + Prisma adapter + Google provider
- next-themes สำหรับ dark mode
