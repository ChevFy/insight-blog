import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { auth } from "@/app/auth"
import Navbar from "@/components/navbar"
import prisma from "@/lib/prisma"
import { getCoverImagePublicUrl } from "@/lib/supabase/storage"

function formatDate(date: Date) {
    return new Intl.DateTimeFormat("en", {
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(date)
}

function formatCategory(category: string | null) {
    if (!category) return "Story"
    return category.charAt(0) + category.slice(1).toLowerCase()
}

export default async function Page(
    { params } : { params  : Promise<{ postid : string }>}
)
{
    const { postid } = await params
    const session = await auth()
    const post = await prisma.post.findUnique({
        where : { slug: postid },
        include: {
            author: true,
        },
    })

    if (!post || !post.published) {
        notFound()
    }

    const paragraphs = post.content
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
    
    return(<>
        <header>
             <Navbar session={session}/>
        </header>
        <main className="min-h-screen bg-background pt-24 pb-16">
            <article className="mx-auto w-full max-w-3xl px-6 sm:px-8 lg:px-0">
                <div className="mb-10 space-y-6 border-b pb-10">

                    <div className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {formatCategory(post.category)}
                    </div>

                    <div className="space-y-4">
                        <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
                            {post.title}
                        </h1>
                        {post.excerpt && (
                            <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                                {post.excerpt}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div>
                            <Link
                                href={`/profile/${post.author.id}`}
                                className="font-medium text-foreground hover:text-primary hover:underline"
                            >
                                {post.author.name ?? "Anonymous"}
                            </Link>
                        </div>
                        <span className="hidden h-1 w-1 rounded-full bg-muted-foreground sm:inline-flex" />
                        <time dateTime={post.createdAt.toISOString()}>
                            {formatDate(post.createdAt)}
                        </time>
                    </div>
                </div>

                {post.coverImage && (
                    <div className="mb-12 overflow-hidden rounded-3xl border bg-muted shadow-sm">
                        <div className="relative aspect-[16/9] w-full">
                            <Image
                                src={getCoverImagePublicUrl(post.coverImage)}
                                alt={post.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                )}

                <div className="mx-auto max-w-2xl space-y-6 text-[18px] leading-8 text-foreground/90 sm:text-[20px] sm:leading-9">
                    {paragraphs.map((paragraph, index) => (
                        <p key={`${post.id}-${index}`} className="text-pretty">
                            {paragraph}
                        </p>
                    ))}
                </div>
            </article>
        </main>
    </>)
}