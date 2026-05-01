# lucide-react เบื้องต้น

Icon library ที่ใช้ในโปรเจคนี้ — มี icon กว่า 1,500 ตัว เป็น SVG tree-shakable

---

## 1. ติดตั้ง

```bash
pnpm add lucide-react
```

โปรเจคนี้ใช้เวอร์ชัน `^1.8.0` (ดู [package.json](../package.json))

> หมายเหตุ: ถ้าติดตั้ง shadcn/ui โดยเลือก icon library เป็น `lucide` (ตามที่โปรเจคนี้ตั้งไว้ใน [components.json](../components.json)) `lucide-react` จะถูกติดตั้งให้อัตโนมัติ

## 2. วิธีใช้งาน

นำเข้า icon เฉพาะตัวที่จะใช้ (named import) — ชื่อเป็น **PascalCase**:

```tsx
import { Moon, Sun, Search, Menu, User } from "lucide-react"

export function Header() {
  return (
    <header>
      <Search />
      <User />
    </header>
  )
}
```

## 3. Props ที่ใช้บ่อย

```tsx
<Moon
  size={24}          // default 24
  strokeWidth={2}    // default 2
  color="currentColor"
  className="text-primary"
  absoluteStrokeWidth={false}
/>
```

> เคล็ดลับ: ใช้ Tailwind `className` ควบคุมขนาดและสีดีกว่า props เช่น `<Moon className="h-5 w-5 text-muted-foreground" />`

## 4. ตัวอย่างจากโปรเจค

### Theme toggle — [components/theme-toggle.tsx](../components/theme-toggle.tsx)

```tsx
"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  )
}
```

### ใช้เป็น loading spinner

```tsx
import { Loader2 } from "lucide-react"

<Button disabled>
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  กำลังโหลด...
</Button>
```

### ใช้ใน form field

```tsx
import { Mail, Lock } from "lucide-react"

<div className="relative">
  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
  <Input className="pl-10" type="email" />
</div>
```

## 5. หา icon ที่ต้องการ

ไปที่ https://lucide.dev/icons — ค้นหาชื่อ แล้วคัดลอกชื่อ PascalCase มาใช้

ชื่อที่ใช้บ่อย:

| หมวด | Icons |
| --- | --- |
| Navigation | `Menu`, `X`, `ChevronDown`, `ArrowRight` |
| Actions | `Plus`, `Pencil`, `Trash2`, `Save`, `Search` |
| User | `User`, `Users`, `LogIn`, `LogOut` |
| Status | `Check`, `AlertCircle`, `Info`, `Loader2` |
| Content | `FileText`, `Image`, `Heart`, `MessageCircle` |
| Theme | `Sun`, `Moon`, `Monitor` |

## 6. Dynamic icon (ไม่แนะนำ)

```tsx
import { icons } from "lucide-react"

const Icon = icons["Menu"]
<Icon />
```

❌ การใช้แบบนี้ทำให้ bundle ใหญ่เพราะ import icon ทั้งหมด — ใช้ named import ตามปกติจะดีกว่า

## 7. สรุป

1. `pnpm add lucide-react`
2. `import { IconName } from "lucide-react"`
3. ใช้ Tailwind className ควบคุมขนาด/สี — `h-4 w-4 text-primary`
4. ดู icon ได้ที่ https://lucide.dev/icons
