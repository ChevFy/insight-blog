import { auth } from "@/app/auth"
import Navbar from "@/components/navbar"
import Link from "next/link"
import prisma from "@/lib/prisma"
import { PostCard } from "@/components/home/post-card"
import { CATEGORIES, categoryFromSlug } from "@/lib/data/categories"

export default async function Page({
    searchParams,
}: {
    searchParams?: { page?: string; category?: string }
}) {
    const session = await auth()

    const page = Math.max(1, Number(searchParams?.page ?? 1) || 1)
    const perPage = 9
    const selectedCategory = categoryFromSlug(searchParams?.category)

    const where = selectedCategory
        ? { published: true, category: selectedCategory }
        : { published: true }

    const total = await prisma.post.count({ where })
    const posts = await prisma.post.findMany({
        where,
        skip: (page - 1) * perPage,
        take: perPage,
        orderBy: { publishedAt: 'desc' },
    })

    const totalPages = Math.max(1, Math.ceil(total / perPage))

    const buildHref = (nextPage: number, nextCategory: string | null = searchParams?.category ?? null) => {
        const params = new URLSearchParams()

        if (nextPage > 1) params.set("page", String(nextPage))
        if (nextCategory) params.set("category", nextCategory)

        const query = params.toString()
        return query ? `/post?${query}` : "/post"
    }

    return (
        <>
            <Navbar session={session} />

            <main className="w-full px-8 py-16">
                <div className="mx-auto mb-8 flex w-full max-w-7xl flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <h2 className="text-3xl font-bold">All Posts</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Showing page {page} of {totalPages}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Link
                            href={buildHref(1, null)}
                            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                                !selectedCategory
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "hover:border-primary hover:text-primary"
                            }`}
                        >
                            All
                        </Link>

                        {CATEGORIES.map((category) => {
                            const isActive = selectedCategory === category.value

                            return (
                                <Link
                                    key={category.value}
                                    href={buildHref(1, category.slug)}
                                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                                        isActive
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "hover:border-primary hover:text-primary"
                                    }`}
                                >
                                    {category.label}
                                </Link>
                            )
                        })}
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
                        href={buildHref(Math.max(1, page - 1))}
                        className={`px-3 py-1 rounded-md border ${page === 1 ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        Previous
                    </Link>
                    <div className="hidden sm:block text-sm text-muted-foreground">
                        Page {page} / {totalPages}
                    </div>

                    <Link
                        href={buildHref(Math.min(totalPages, page + 1))}
                        className={`px-3 py-1 rounded-md border ${page === totalPages ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        Next
                    </Link>
                </nav>
            </main>
        </>
    )
}