# shadcn/ui เบื้องต้น

คู่มือติดตั้งและใช้งาน shadcn/ui ในโปรเจค Next.js โดยใช้ `pnpm`

> shadcn/ui **ไม่ใช่ library** — มันคือ collection ของ components ที่ copy เข้ามาใน codebase (เป็นเจ้าของโค้ดเอง แก้ได้ตามใจ)

---

## 1. ข้อกำหนดก่อนติดตั้ง

- Next.js ติดตั้งเสร็จแล้ว (ดู [01-nextjs.md](./01-nextjs.md))
- Tailwind CSS v4 (โปรเจคนี้ใช้ `tailwindcss@^4` + `@tailwindcss/postcss`)
- TypeScript

## 2. Init shadcn

รันครั้งเดียวในโปรเจค:

```bash
pnpm dlx shadcn@latest init
```

คำถามที่ถูกถาม (ค่าที่โปรเจคนี้ตอบ — ดู [components.json](../components.json)):

| คำถาม | ค่าในโปรเจค |
| --- | --- |
| Style | `radix-nova` |
| Base color | `neutral` |
| Global CSS file | `app/globals.css` |
| CSS variables | `true` |
| RSC | `true` |
| TSX | `true` |
| Import alias — components | `@/components` |
| Import alias — utils | `@/lib/utils` |
| Import alias — ui | `@/components/ui` |
| Icon library | `lucide` |

ผลลัพธ์:

1. สร้าง [components.json](../components.json)
2. เพิ่ม `cn()` helper ใน [lib/utils.ts](../lib/utils.ts):

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

3. เพิ่ม CSS variables (design tokens) ใน `app/globals.css` เช่น `--background`, `--primary`, `--card` ฯลฯ

## 3. เพิ่ม component

ใช้คำสั่ง `add`:

```bash
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card input label
```

โปรเจคนี้มี components ใน [components/ui/](../components/ui/):

- `button.tsx`
- `card.tsx`
- `field.tsx`
- `input.tsx`
- `label.tsx`
- `navigation-menu.tsx`
- `separator.tsx`

### เพิ่มทีเดียวหลายตัว

```bash
pnpm dlx shadcn@latest add button card input label separator
```

### ดู component ที่ใช้ได้

```bash
pnpm dlx shadcn@latest add
```

(กด `i` หรือ `space` เลือกแล้ว enter)

## 4. การใช้งาน component

นำเข้าจาก `@/components/ui/...`:

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export function LoginForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>เข้าสู่ระบบ</CardTitle>
      </CardHeader>
      <CardContent>
        <Input type="email" placeholder="email@example.com" />
        <Button type="submit">Sign in</Button>
      </CardContent>
    </Card>
  )
}
```

ดูตัวอย่างจริงใน [components/auth/login-card.tsx](../components/auth/login-card.tsx)

## 5. Variants ของ Button

Button มี variant หลายแบบ (ใช้ `class-variance-authority`):

```tsx
<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">ลบ</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

## 6. ธีมสี (Dark mode)

โปรเจคนี้ใช้ `next-themes` ร่วมกับ shadcn ใน [components/providers.tsx](../components/providers.tsx):

```tsx
"use client"
import { ThemeProvider } from "next-themes"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  )
}
```

ติดตั้ง `next-themes`:

```bash
pnpm add next-themes
```

และใน `<html>` ต้องมี `suppressHydrationWarning` (ดู [app/layout.tsx](../app/layout.tsx))

Toggle theme ตัวอย่าง: [components/theme-toggle.tsx](../components/theme-toggle.tsx)

## 7. Custom component

เนื่องจากไฟล์ `components/ui/*.tsx` เป็นของเรา → **แก้ได้เลย** เช่น เปลี่ยน default variant, เพิ่ม prop, เปลี่ยนสไตล์

## 8. Update shadcn component

```bash
pnpm dlx shadcn@latest add button --overwrite
```

> ⚠️ จะเขียนทับไฟล์ — ถ้าคุณแก้ custom ไว้ต้อง merge เอง

## 9. สรุป workflow

1. `pnpm dlx shadcn@latest init` (ครั้งเดียว)
2. `pnpm dlx shadcn@latest add <component>` ตามที่ต้อง
3. `import` จาก `@/components/ui/...`
4. ใช้ `cn()` เมื่อต้องรวม className แบบมีเงื่อนไข
