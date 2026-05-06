import { auth } from "@/app/auth"
import Navbar from "@/components/navbar"
import Link from "next/link"
import prisma from "@/lib/prisma"
import { PostCard } from "@/components/home/post-card"

export default async function Page({
    searchParams,
}: {
    searchParams?: { page?: string }
}) {
    const session = await auth()

    const page = Math.max(1, Number(searchParams?.page ?? 1) || 1)
    const perPage = 9

    const total = await prisma.post.count()
    const posts = await prisma.post.findMany({
        skip: (page - 1) * perPage,
        take: perPage,
        orderBy: { publishedAt: 'desc' },
    })

    const totalPages = Math.max(1, Math.ceil(total / perPage))

    return (
        <>
            <Navbar session={session} />

            <main className="w-full px-8 py-16">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="text-3xl font-bold">All Posts</h2>
                        <p className="text-sm text-muted-foreground mt-1">Showing page {page} of {totalPages}</p>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-7xl grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
                    {posts.map((post) => (
                        // @ts-expect-error - prisma model maps to Post type used by PostCard
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>

                <nav className="flex items-center justify-between gap-3 mt-10">
                    <Link
                        href={`/post?page=${Math.max(1, page - 1)}`}
                        className={`px-3 py-1 rounded-md border ${page === 1 ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        Previous
                    </Link>
                    <div className="hidden sm:block text-sm text-muted-foreground">
                        Page {page} / {totalPages}
                    </div>

                    <Link
                        href={`/post?page=${Math.min(totalPages, page + 1)}`}
                        className={`px-3 py-1 rounded-md border ${page === totalPages ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        Next
                    </Link>
                </nav>
            </main>
        </>
    )
}