"use server"

import { revalidatePath } from "next/cache"

import { auth } from "@/app/auth"
import prisma from "@/lib/prisma"

export async function publishPostAction(formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) return

    const postId = formData.get("postId")?.toString()
    if (!postId) return

    const post = await prisma.post.findUnique({
        where: { id: postId },
        select: { id: true, slug: true, authorId: true, published: true },
    })

    if (!post || post.authorId !== session.user.id || post.published) return

    await prisma.post.update({
        where: { id: post.id },
        data: {
            published: true,
            publishedAt: new Date(),
        },
    })

    revalidatePath(`/profile/${session.user.id}`)
    revalidatePath("/")
    revalidatePath(`/post/${post.slug}`)
}

export async function deletePostAction(formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) return

    const postId = formData.get("postId")?.toString()
    if (!postId) return

    const post = await prisma.post.findUnique({
        where: { id: postId },
        select: { id: true, slug: true, authorId: true },
    })

    if (!post || post.authorId !== session.user.id) return

    await prisma.post.delete({
        where: { id: post.id },
    })

    revalidatePath(`/profile/${session.user.id}`)
    revalidatePath("/")
    revalidatePath(`/post/${post.slug}`)
}