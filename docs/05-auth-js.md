# Auth.js (NextAuth v5) เบื้องต้น

คู่มือติดตั้ง Auth.js (ชื่อใหม่ของ NextAuth) สำหรับ Next.js App Router พร้อม Prisma adapter และ Google provider

> โปรเจคนี้ใช้ **next-auth `5.0.0-beta.31`** + **@auth/prisma-adapter**

---

## 1. ติดตั้ง

```bash
pnpm add next-auth@beta @auth/prisma-adapter
```

> เวอร์ชัน 5 ยังเป็น beta — ต้องใช้ `@beta` ตอนติดตั้ง

## 2. เตรียม Prisma

ต้องตั้ง Prisma เรียบร้อยก่อน (ดู [04-prisma.md](./04-prisma.md)) และ schema ต้องมี model ที่ Auth.js ต้องใช้ — **4 models** บังคับ:

ดู [prisma/schema.prisma](../prisma/schema.prisma):

```prisma
model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  accounts      Account[]
  sessions      Session[]
  // ...fields ของเราเพิ่มเติม เช่น hashedPassword, role
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime
  @@unique([identifier, token])
}
```

จากนั้น migrate:

```bash
pnpm dlx prisma migrate dev --name add_auth
```

## 3. Generate AUTH_SECRET

```bash
pnpm dlx auth secret
```

จะเพิ่ม `AUTH_SECRET=...` ลงใน `.env` ให้เอง หรือจะทำเองก็ได้:

```bash
openssl rand -base64 32
```

## 4. ตั้ง Google OAuth credentials

1. ไปที่ https://console.cloud.google.com
2. สร้าง OAuth 2.0 Client ID
3. Authorized redirect URI:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://<domain>/api/auth/callback/google`
4. ใส่ใน `.env`:

```env
AUTH_GOOGLE_ID="..."
AUTH_GOOGLE_SECRET="..."
AUTH_SECRET="..."
```

## 5. สร้าง config file

ดูตัวอย่างจริงใน [app/auth.ts](../app/auth.ts):

```ts
import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { PrismaClient } from "@/lib/generated/prisma/client"

const prisma = new PrismaClient()

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  secret: process.env.AUTH_SECRET,
})
```

Auth.js v5 export **4 ตัว** จาก `NextAuth()`:

| Export | ใช้ที่ไหน |
| --- | --- |
| `handlers` | API route handler |
| `auth` | อ่าน session ใน Server Component / middleware |
| `signIn` | Server Action / Client sign-in |
| `signOut` | Server Action / Client sign-out |

## 6. สร้าง route handler

สร้าง [app/api/auth/[...nextauth]/route.ts](../app/api/auth/[...nextauth]/route.ts):

```ts
import { handlers } from "@/app/auth"
export const { GET, POST } = handlers
```

ไฟล์นี้จัดการทุก request ที่ `/api/auth/*` (sign-in, callback, sign-out, session)

## 7. Wrap app ด้วย SessionProvider

เพื่อให้ client component ใช้ hook `useSession()` ได้ — ดู [components/session-wrapper.tsx](../components/session-wrapper.tsx):

```tsx
"use client"
import { SessionProvider } from "next-auth/react"

export default function SessionWrapper({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>
}
```

แล้วใส่ใน [app/layout.tsx](../app/layout.tsx):

```tsx
import SessionWrapper from "@/components/session-wrapper"

<body>
  <Providers>
    <SessionWrapper>{children}</SessionWrapper>
  </Providers>
</body>
```

## 8. การใช้งาน

### Server Component — `auth()`

```tsx
import { auth } from "@/app/auth"

export default async function Page() {
  const session = await auth()

  if (!session?.user) return <p>ยังไม่ได้เข้าสู่ระบบ</p>

  return <p>สวัสดี {session.user.name}</p>
}
```

### Client Component — `useSession()`

```tsx
"use client"
import { useSession } from "next-auth/react"

export function UserBadge() {
  const { data: session, status } = useSession()

  if (status === "loading") return <p>กำลังโหลด...</p>
  if (!session) return <p>ยังไม่เข้าสู่ระบบ</p>

  return <p>{session.user?.email}</p>
}
```

### Sign in / Sign out — Server Action

```tsx
import { signIn, signOut } from "@/app/auth"

// ปุ่ม Sign in with Google
<form action={async () => {
  "use server"
  await signIn("google")
}}>
  <button type="submit">Sign in with Google</button>
</form>

// ปุ่ม Sign out
<form action={async () => {
  "use server"
  await signOut()
}}>
  <button type="submit">Sign out</button>
</form>
```

### Sign in — Client

```tsx
"use client"
import { signIn, signOut } from "next-auth/react"

<button onClick={() => signIn("google")}>Sign in</button>
<button onClick={() => signOut()}>Sign out</button>
```

## 9. Protect route ด้วย middleware

สร้าง `middleware.ts` ที่ root:

```ts
export { auth as middleware } from "@/app/auth"

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
}
```

## 10. เพิ่ม Credentials provider (email + password)

ถ้าต้องการ login ด้วย email/password — เพิ่มใน providers:

```ts
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

Credentials({
  credentials: {
    email: { label: "Email", type: "email" },
    password: { label: "Password", type: "password" },
  },
  async authorize(credentials) {
    const user = await prisma.user.findUnique({
      where: { email: credentials.email as string },
    })
    if (!user?.hashedPassword) return null

    const ok = await bcrypt.compare(
      credentials.password as string,
      user.hashedPassword,
    )
    return ok ? user : null
  },
}),
```

> หมายเหตุ: Credentials provider ต้องตั้ง `session: { strategy: "jwt" }` เพราะ Prisma adapter ไม่รองรับ session แบบ DB กับ credentials

## 11. ไฟล์สำคัญในโปรเจคนี้

| ไฟล์ | หน้าที่ |
| --- | --- |
| [app/auth.ts](../app/auth.ts) | config หลัก export `handlers, auth, signIn, signOut` |
| [app/api/auth/[...nextauth]/route.ts](../app/api/auth/[...nextauth]/route.ts) | route handler |
| [components/session-wrapper.tsx](../components/session-wrapper.tsx) | `SessionProvider` สำหรับ client hook |
| [prisma/schema.prisma](../prisma/schema.prisma) | models `User`, `Account`, `Session`, `VerificationToken` |

## 12. ⚠️ ข้อควรระวัง

- Auth.js v5 **ต่างจาก v4 พอสมควร** — อย่าใช้ตัวอย่างของ v4 ที่ import จาก `next-auth/next`
- หลังแก้ Prisma schema ต้อง `prisma generate` + migrate
- `AUTH_SECRET` ต้องตั้งเสมอใน production ไม่งั้น session จะเสีย
- Google redirect URI ต้องเป็น `/api/auth/callback/google` (ไม่ใช่ `/callback/google`)
