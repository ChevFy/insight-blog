"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { auth } from "@/app/auth"
import prisma from "@/lib/prisma"
import { Category } from "@/lib/generated/prisma/client"
import { categoryFromSlug } from "@/lib/data/categories"
import { uploadCoverImage } from "@/lib/supabase/storage"

const inputSchema = z.object({
    title: z.string().trim().min(1, "Title required").max(200),
    excerpt: z.string().trim().max(500).optional().transform((v) => v || undefined),
    content: z.string().trim().min(1, "Content required"),
    categorySlug: z.string().optional(),
    mode: z.enum(["draft", "publish"]),
})

export type CreatePostResult =
    | { ok: true; postId: string; slug: string; published: boolean }
    | { ok: false; error: string }

function slugify(input: string): string {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\u0E00-\u0E7F\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 80)
        .replace(/^-+|-+$/g, "")
}

export async function createPostAction(formData: FormData): Promise<CreatePostResult> {
    const session = await auth()
    if (!session?.user?.id) {
        return { ok: false, error: "You must sign in before creating a post" }
    }

    const parsed = inputSchema.safeParse({
        title: formData.get("title")?.toString() ?? "",
        excerpt: formData.get("excerpt")?.toString() ?? "",
        content: formData.get("content")?.toString() ?? "",
        categorySlug: formData.get("category")?.toString() || undefined,
        mode: formData.get("mode")?.toString() ?? "publish",
    })
    if (!parsed.success) {
        return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" }
    }

    const { title, excerpt, content, categorySlug, mode } = parsed.data

    let category: Category | null = null
    if (categorySlug) {
        category = categoryFromSlug(categorySlug)
        if (!category) return { ok: false, error: "Invalid category" }
    }

    let coverPath: string | null = null
    const cover = formData.get("cover")
    if (cover instanceof File && cover.size > 0) {
        try {
            coverPath = await uploadCoverImage(cover, session.user.id)
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Image upload failed"
            return { ok: false, error: msg }
        }
    }

    const slugBase = slugify(title) || "post"
    const slug = `${slugBase}-${Date.now().toString(36)}`
    const isPublishing = mode === "publish"

    const post = await prisma.post.create({
        data: {
            title,
            slug,
            excerpt: excerpt ?? null,
            content,
            coverImage: coverPath,
            category,
            published: isPublishing,
            publishedAt: isPublishing ? new Date() : null,
            authorId: session.user.id,
        },
    })

    if (isPublishing) revalidatePath("/")

    return { ok: true, postId: post.id, slug: post.slug, published: post.published }
}
