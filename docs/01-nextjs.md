# Next.js เบื้องต้น

คู่มือการติดตั้งและใช้งาน Next.js สำหรับโปรเจค `insight-blog` โดยใช้ `pnpm` เป็น package manager

> โปรเจคนี้ใช้ **Next.js 16.2.4** + **React 19.2.4** + **TypeScript** + **App Router**

---

## 1. ติดตั้ง pnpm (ถ้ายังไม่มี)

```bash
npm install -g pnpm
```

ตรวจสอบเวอร์ชัน:

```bash
pnpm -v
```

## 2. สร้างโปรเจค Next.js ใหม่

```bash
pnpm create next-app@latest insight-blog
```

ตอบคำถามเป็น (ตามที่โปรเจคนี้ใช้):

- TypeScript? **Yes**
- ESLint? **Yes**
- Tailwind CSS? **Yes**
- `src/` directory? **No** (โปรเจคนี้ไม่ใช้ `src/`)
- App Router? **Yes**
- Turbopack? **Yes** (แนะนำ)
- Import alias? **Yes** → `@/*`

จากนั้น:

```bash
cd insight-blog
pnpm install
pnpm dev
```

เปิดที่ http://localhost:3000

## 3. โครงสร้างโปรเจค (จากโปรเจคจริง)

```
insight-blog/
├── app/                # App Router — route ต่าง ๆ
│   ├── layout.tsx      # root layout
│   ├── page.tsx        # หน้า `/`
│   ├── globals.css     # tailwind + design tokens
│   ├── (auth)/         # route group สำหรับหน้า login/register
│   └── api/            # API routes (server)
├── components/         # React components
│   ├── ui/             # shadcn components
│   ├── auth/           # login/register cards
│   └── home/           # hero, featured posts ฯลฯ
├── lib/                # utils, types, prisma client ที่ generate แล้ว
├── prisma/             # schema.prisma
├── public/             # static assets
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 4. Scripts ใน `package.json`

ดูไฟล์ [package.json](../package.json)

```json
"scripts": {
  "dev":   "next dev",
  "build": "next build",
  "start": "next start",
  "lint":  "eslint"
}
```

คำสั่งที่ใช้บ่อย:

| คำสั่ง | ใช้ทำอะไร |
| --- | --- |
| `pnpm dev` | รัน dev server |
| `pnpm build` | build production |
| `pnpm start` | รัน production server (ต้อง build ก่อน) |
| `pnpm lint` | ตรวจ code ด้วย ESLint |

## 5. App Router — การสร้างหน้า

ใน Next.js App Router หนึ่ง folder = หนึ่ง route โดยไฟล์ `page.tsx` คือหน้าที่ถูก render

### ตัวอย่าง: Root layout ([app/layout.tsx](../app/layout.tsx))

```tsx
import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import SessionWrapper from "@/components/session-wrapper";

export const metadata: Metadata = {
  title: "Insight Blog",
  description: "...",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <SessionWrapper>{children}</SessionWrapper>
        </Providers>
      </body>
    </html>
  );
}
```

### ตัวอย่าง: หน้า home ([app/page.tsx](../app/page.tsx))

```tsx
export default function HomePage() {
  return <main>...</main>;
}
```

### Route group `(folder)`

`(auth)` เป็น **route group** ใช้จัดกลุ่ม route โดยไม่กระทบ URL
- `app/(auth)/login/page.tsx` → URL เป็น `/login` (ไม่ใช่ `/auth/login`)

## 6. Server Component vs Client Component

- ทุกไฟล์ใน `app/` เป็น **Server Component** โดย default
- เพิ่ม `"use client"` บรรทัดแรก เพื่อทำให้เป็น Client Component

ตัวอย่างใน [components/providers.tsx](../components/providers.tsx):

```tsx
"use client"

import { ThemeProvider } from "next-themes";
...
```

**ใช้ Client Component เมื่อ**: ต้อง `useState`, `useEffect`, event handlers, browser APIs

## 7. API Route

สร้างไฟล์ `app/api/<path>/route.ts` แล้ว export HTTP method

ตัวอย่างจากโปรเจค [app/api/auth/[...nextauth]/route.ts](../app/api/auth/[...nextauth]/route.ts):

```ts
import { handlers } from "@/app/auth"
export const { GET, POST } = handlers
```

## 8. Import alias `@/`

ตั้งใน `tsconfig.json` เรียบร้อย — อ้างจาก root project:

```tsx
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
```

## 9. Environment variables

สร้าง `.env` (ไม่ commit) โดยอ้างอิงจาก [.env.example](../.env.example):

```env
DATABASE_URL="..."
DIRECT_URL="..."
AUTH_SECRET="..."
AUTH_GOOGLE_ID="..."
AUTH_GOOGLE_SECRET="..."
```

- ขึ้นต้นด้วย `NEXT_PUBLIC_` = เห็นได้ใน browser
- ไม่ขึ้นต้น = server-side เท่านั้น

## 10. ⚠️ ข้อควรระวัง: Next.js 16

โปรเจคนี้เป็น Next.js **16** ซึ่งมี breaking changes จากเวอร์ชันเก่า — ก่อนเขียนโค้ดใหม่ ๆ ให้เช็ค docs ใน `node_modules/next/dist/docs/` ก่อนเสมอ (ตามที่ระบุใน [AGENTS.md](../AGENTS.md))
