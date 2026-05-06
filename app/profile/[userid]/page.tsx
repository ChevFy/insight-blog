import { auth } from "@/app/auth"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { PrismaClient } from "@/lib/generated/prisma/client"
import {
  deletePostAction,
  publishPostAction,
} from "@/app/profile/[userid]/actions"
import {
  CalendarDays,
  Mail,
  User,
  FileText,
  Pencil,
} from "lucide-react"

const prisma = new PrismaClient()

export default async function Page({
  params,
}: {
  params: Promise<{ userid: string }>
}) {
  const { userid } = await params
  const session = await auth()

  const user = await prisma.user.findUnique({
    where: { id: userid },
    include: {
      posts: {
        orderBy: { publishedAt: "desc" },
        take: 5,
      },
      comments: true,
    },
  })

  if (!user) notFound()

  const isOwner = session?.user?.id === user.id

  return (
    <>
      <header>
        <Navbar session={session} />
      </header>

      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-5xl px-4">
          <Card>
            <CardContent>
              <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-end gap-4">
                  <div className="relative size-28 shrink-0 overflow-hidden rounded-full bg-background ring-4 ring-background md:size-36">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name ?? "avatar"}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center bg-muted text-4xl font-semibold text-muted-foreground">
                        {user.name?.[0]?.toUpperCase() ?? "?"}
                      </div>
                    )}
                  </div>

                  <div className="pb-2">
                    <h1 className="text-2xl font-bold md:text-3xl">
                      {user.name ?? "Anonymous"}
                    </h1>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>

                {/* {isOwner && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Pencil className="size-4" />
                      Edit Profile
                    </Button>
                  </div>
                )} */}
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 grid gap-4">
            <StatCard icon={<FileText className="size-5" />} label="Posts" value={user.posts.length.toString()} />
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-1">
              <CardContent className="space-y-4">
                <h2 className="text-lg font-semibold">About</h2>
                <Separator />
                <InfoRow
                  icon={<User className="size-4 text-muted-foreground" />}
                  label="Name"
                  value={user.name ?? "—"}
                />
                <InfoRow
                  icon={<Mail className="size-4 text-muted-foreground" />}
                  label="Email"
                  value={user.email ?? "—"}
                />
                <InfoRow
                  icon={<CalendarDays className="size-4 text-muted-foreground" />}
                  label="Joined"
                  value={user.createdAt.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                  })}
                />
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Recent Posts</h2>
                </div>
                <Separator />
                <div className="space-y-3">
                  {user.posts.length > 0 ? (
                    user.posts.map((post) => (
                      <div
                        key={post.id}
                        className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-accent"
                      >
                        <div>
                          <p className="font-medium">{post.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {post.published
                              ? post.publishedAt
                                ? post.publishedAt.toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })
                                : "Published"
                              : "Draft"}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {post.published ? (
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/post/${post.slug}`}>Read</Link>
                            </Button>
                          ) : (
                            <form action={publishPostAction}>
                              <input type="hidden" name="postId" value={post.id} />
                              <Button variant="outline" size="sm" type="submit">
                                Publish
                              </Button>
                            </form>
                          )}
                          {isOwner && 
                          <form action={deletePostAction}>
                            <input type="hidden" name="postId" value={post.id} />
                            <Button variant="destructive" size="sm" type="submit">
                              Delete
                            </Button>
                          </form>
                          }
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-4 text-center text-sm text-muted-foreground">
                      No posts yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      {icon}
      <span className="text-muted-foreground">{label}</span>
      <span className="ml-auto truncate font-medium">{value}</span>
    </div>
  )
}
