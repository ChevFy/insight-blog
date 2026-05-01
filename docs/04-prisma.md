# Prisma เบื้องต้น

ORM สำหรับ TypeScript — โปรเจคนี้ใช้ Prisma v6 กับ PostgreSQL (Supabase)

---

## 1. ติดตั้ง

```bash
pnpm add -D prisma
pnpm add @prisma/client
```

โปรเจคนี้ใช้:
- `prisma` `^6.0.0` (dev)
- `@prisma/client` `^6.0.0`

## 2. Init Prisma

```bash
pnpm dlx prisma init
```

จะได้:
- `prisma/schema.prisma` — schema ของ database
- `.env` — เพิ่ม `DATABASE_URL`

## 3. ตั้ง DATABASE_URL

โปรเจคนี้ใช้ Supabase Postgres — ดู [.env.example](../.env.example):

```env
# Pooled connection (app runtime — pgbouncer)
DATABASE_URL="postgresql://postgres.[REF]:[PASS]@[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection (migrations)
DIRECT_URL="postgresql://postgres.[REF]:[PASS]@[REGION].pooler.supabase.com:5432/postgres"
```

ต้องมีทั้งสอง URL เพราะ Supabase ต้องใช้ `directUrl` สำหรับ migration

## 4. เขียน schema

ดูไฟล์ [prisma/schema.prisma](../prisma/schema.prisma) — โครงตัวอย่างจากโปรเจค:

```prisma
generator client {
  provider = "prisma-client"
  output   = "../lib/generated/prisma"   // custom output path
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

enum Role {
  USER
  ADMIN
}

model User {
  id             String   @id @default(cuid())
  email          String   @unique
  name           String?
  hashedPassword String?
  role           Role     @default(USER)
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt

  posts    Post[]
  accounts Account[]
  sessions Session[]
}

model Post {
  id        String   @id @default(cuid())
  slug      String   @unique
  title     String
  content   String   @db.Text
  published Boolean  @default(false)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
}
```

### คำศัพท์สำคัญ

| Directive | ทำหน้าที่ |
| --- | --- |
| `@id` | primary key |
| `@unique` | unique constraint |
| `@default(cuid())` | ค่า default |
| `@updatedAt` | อัปเดตอัตโนมัติเมื่อแถวถูก update |
| `@db.Text` | ใช้ PostgreSQL type `TEXT` |
| `@relation` | foreign key |
| `onDelete: Cascade` | ลบ parent → ลบลูกอัตโนมัติ |

## 5. Generate Prisma Client

```bash
pnpm dlx prisma generate
```

จะ generate client ไปที่ `lib/generated/prisma/` (ตาม `output` ใน schema) — ไฟล์นี้ **ไม่ควร commit** (อยู่ใน `.gitignore`)

## 6. Migrate — สร้าง/ปรับ database

### ครั้งแรก

```bash
pnpm dlx prisma migrate dev --name init
```

จะ:
1. สร้างไฟล์ SQL ใน `prisma/migrations/`
2. รัน migration ลง DB
3. generate client ใหม่

### เมื่อแก้ schema

```bash
pnpm dlx prisma migrate dev --name add_comment_model
```

### Production

```bash
pnpm dlx prisma migrate deploy
```

### Sync schema โดยไม่สร้าง migration (dev เท่านั้น)

```bash
pnpm dlx prisma db push
```

## 7. Prisma Studio — GUI

```bash
pnpm dlx prisma studio
```

เปิดที่ http://localhost:5555 — ดู/แก้ข้อมูลใน DB ได้

## 8. ใช้ Prisma Client ใน code

เนื่องจาก output ถูกตั้งเป็น `lib/generated/prisma` จึง import ตามนี้ (ดูตัวอย่างใน [app/auth.ts](../app/auth.ts)):

```ts
import { PrismaClient } from "@/lib/generated/prisma/client"

const prisma = new PrismaClient()

// Create
const user = await prisma.user.create({
  data: { email: "a@b.com", name: "Ann" },
})

// Read
const posts = await prisma.post.findMany({
  where: { published: true },
  include: { author: true },
  orderBy: { createdAt: "desc" },
})

// Update
await prisma.post.update({
  where: { id: "..." },
  data: { published: true },
})

// Delete
await prisma.post.delete({ where: { id: "..." } })
```

## 9. Singleton pattern (แนะนำสำหรับ Next.js)

ใน dev mode Next.js hot-reload จะสร้าง `PrismaClient` ใหม่ทุกครั้ง — ทำให้ connection รั่ว แนะนำให้สร้าง singleton:

```ts
// lib/prisma.ts
import { PrismaClient } from "@/lib/generated/prisma/client"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
```

แล้ว `import { prisma } from "@/lib/prisma"` ทุกที่

## 10. คำสั่งที่ใช้บ่อยสรุป

| คำสั่ง | ใช้ทำอะไร |
| --- | --- |
| `pnpm dlx prisma init` | เริ่มโปรเจค |
| `pnpm dlx prisma generate` | gen client หลังแก้ schema |
| `pnpm dlx prisma migrate dev --name x` | สร้าง + รัน migration |
| `pnpm dlx prisma migrate deploy` | รัน migration บน prod |
| `pnpm dlx prisma db push` | sync schema (dev) |
| `pnpm dlx prisma studio` | GUI |
| `pnpm dlx prisma format` | format schema |

## 11. ⚠️ ข้อควรระวัง

- `PrismaClient` ใช้ได้เฉพาะ **Server** (Server Component / API route / Server Action) — อย่าใช้ใน Client Component
- หลังแก้ `schema.prisma` ต้อง `generate` ใหม่เสมอ
- commit folder `prisma/migrations/` แต่อย่า commit `lib/generated/`
