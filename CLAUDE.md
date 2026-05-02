# Insight Blog - Project Guidelines & Tech Stack

## Tech Stack

### Core Framework
- **Next.js 16.2.4** with App Router (Turbopack compiler)
  - ⚠️ **Warning**: This version has breaking changes from Next.js 15. Check `/node_modules/next/dist/docs/` for updated APIs before writing code.
  - Server/Client component distinctions are strict - verify component type before adding hooks or browser APIs
  - Edge Runtime (middleware) cannot use Node.js modules (path, process, fs, etc.)

### Frontend UI
- **React 19.2.4** - Server & Client components
- **Tailwind CSS 4** with shadcn/ui component library
- **Lucide React** - Icon library
- **next-themes** - Dark mode support
- ⚠️ **Warning**: shadcn/ui uses Radix UI primitives - don't replace with custom component libraries without updating all dependents

### Backend & Database
- **Prisma 6.0.0** - Full ORM
  - Uses generated client at `/lib/generated/prisma/client.ts`
  - ⚠️ **Warning**: PrismaClient imports Node.js modules; do NOT import in middleware or client code
  - Schema is at `/prisma/schema.prisma`

### Authentication
- **next-auth 5.0.0-beta.31** (NOT stable v4 - major API differences)
  - Providers: Google OAuth + Credentials (email/password)
  - Strategy: JWT with session callbacks
  - ⚠️ **Warning**: If you upgrade to stable next-auth, `handlers` export won't work - v5 beta required for this App Router setup
  - ⚠️ **Warning**: Keep PrismaAdapter in auth config only for server-side, never import auth.ts in middleware
  - Password hashing: argon2 v0.44+

### Utilities
- **Zod** - Schema validation for forms and API data
- **TypeScript 5** - Full type safety

## Architecture Rules

### 🔴 Critical (Build/Runtime Breaking)
1. **Next.js version compatibility**: Don't upgrade without checking docs. This version has breaking changes.
2. **Edge Runtime safety**: Middleware cannot import Node.js modules. Don't import Prisma, fs, path, process in middleware.
3. **auth.ts imports**: Must export `{ handlers, auth, signIn, signOut }` for v5.0.0-beta.31 API.

### 🟡 Important (Functionality)
1. **Component type**: Verify component is Client/Server before using hooks. Use `'use client'` directive for interactive components.
2. **Form validation**: All user inputs must validate with Zod schemas before database operations.
3. **Type safety**: No `any` types in production code. Use proper types or generics.

### 🟢 Best Practices
1. **File structure**: Follow existing patterns - components in `/components`, pages in `/app`, utilities in `/lib`.
2. **Prisma updates**: Run `prisma migrate dev -n "description"` after schema changes, never edit generated files.
3. **Tailwind classes**: Use shadcn/ui `Button`, `Input`, `Card` components instead of raw divs.

## 📁 File Structure Reference

```
app/                          # Next.js App Router
├── auth.ts                   # NextAuth config (includes PrismaAdapter)
├── layout.tsx                # Root layout
├── page.tsx                  # Home page
├── (auth)/                   # Auth grouped routes
│   ├── sign-in/page.tsx
│   ├── sign-up/page.tsx
│   └── actions.ts            # Server actions for auth
├── (posts)/                  # Posts grouped routes
│   ├── [postid]/page.tsx     # Dynamic post detail
│   └── createpost/page.tsx   # New post form
├── api/
│   └── auth/[...nextauth]/route.ts  # NextAuth API route
└── profile/
    └── [userid]/page.tsx

components/                   # React components
├── auth/                      # Auth components
│   ├── login-card.tsx
│   └── register-card.tsx
├── home/                      # Home page components
│   ├── hero-section.tsx
│   ├── featured-posts.tsx
│   ├── post-card.tsx
│   └── newsletter-cta.tsx
├── posts/                     # Post-related components
│   └── create-post-form.tsx
├── ui/                        # shadcn/ui components
│   ├── button.tsx
│   ├── input.tsx
│   ├── card.tsx
│   └── ...
├── navbar.tsx
├── footer.tsx
└── providers.tsx              # Client context providers

lib/                          # Utilities & logic
├── types.ts                  # Shared TypeScript types
├── utils.ts                  # Helper functions
├── prisma.ts                 # PrismaClient singleton
├── data/
│   ├── posts.ts              # Mock/real post data
│   └── categories.ts         # Category options + slug ↔ enum helpers
├── supabase/
│   └── storage.ts            # Server-only Supabase Storage upload helper
└── generated/
    └── prisma/               # Generated types (DO NOT EDIT)

prisma/
├── schema.prisma             # Database schema definition
└── migrations/               # Migration history
```

## ⚠️ Dependency Warnings

| Package | Issue | Action |
|---------|-------|--------|
| next-auth | Must use v5.0.0-beta.31, not stable | Check version in package.json before upgrade |
| Prisma | Generates Node.js dependent client | Never import in edge runtime (middleware) |
| Tailwind 4 | New postcss config required | Don't remove postcss.config.mjs |
| React 19 | No more forwardRef in components | Use `ref` prop directly in function components |
| TypeScript 5 | `satisfies` operator changed behavior | Check tsconfig.json for compatibility |

## 🔄 Common Workflows

### Adding a new page
1. Create file in `/app` (use existing pattern as reference)
2. If interactive, add `'use client'` directive
3. Import components from `/components`
4. Don't manually edit `/lib/generated/prisma/` files

### Adding database model
1. Edit `/prisma/schema.prisma`
2. Run `pnpm prisma migrate dev -n "model_description"`
3. Update types in `/lib/types.ts` if needed
4. Generated types auto-update in `/lib/generated/prisma/`

### Adding authentication to a route
1. Import `auth` from `@/app/auth`
2. Call `auth()` to get session (server component only)
3. Use middleware for route protection
4. Never import full auth.ts in static components

## Project Todo

- [ ] Complete CreatePost: image upload, crop, save draft
- [ ] Post detail page with comments
- [ ] User profiles with edit capability
- [ ] Admin dashboard with user management
- [ ] Search functionality
- [ ] Category filtering
- [ ] About page
- [ ] Blog page
