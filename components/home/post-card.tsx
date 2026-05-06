import Link from "next/link";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Post } from "@/lib/types";
import { getCoverImagePublicUrl } from "@/lib/supabase/storage";

export function PostCard({ post }: { post: Post }) {
  console.log(post)
  const coverImageUrl = post.coverImage ? getCoverImagePublicUrl(post.coverImage) : null
  // console.log(coverImageUrl)

  return (
    <Link href={`/post/${post.slug}`}>
    <Card className="group gap-0 py-0 hover:ring-primary/50 transition-shadow min-h-[420px]">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 via-primary/10 to-background flex items-center justify-center">
        {coverImageUrl ? (
          <Image
            src={coverImageUrl}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <BookOpen className="h-10 w-10 text-primary/60" />
        )}
      </div>
      <CardHeader className="pt-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
          <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 font-medium">
            {post.category}
          </span>
        </div>
        <CardTitle className="text-2xl font-bold leading-snug group-hover:text-primary transition-colors">
          <span>{post.title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 py-3 ">
        <CardDescription className="line-clamp-4">
          {post.excerpt}
        </CardDescription>
      </CardContent>
    </Card>
    </Link>
  );
}
