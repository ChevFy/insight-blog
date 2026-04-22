import Link from "next/link";
import { BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Post } from "@/lib/types";

export function PostCard({ post }: { post: Post }) {
  return (
    <Card className="group gap-0 py-0 hover:ring-primary/50 transition-shadow">
      <div className="aspect-video bg-gradient-to-br from-primary/20 via-primary/10 to-background flex items-center justify-center">
        <BookOpen className="h-10 w-10 text-primary/60" />
      </div>
      <CardHeader className="pt-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
          <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 font-medium">
            {post.category}
          </span>
        </div>
        <CardTitle className="text-xl font-bold leading-snug group-hover:text-primary transition-colors">
          <Link href="/">{post.title}</Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pt-3">
        <CardDescription className="line-clamp-3">
          {post.excerpt}
        </CardDescription>
      </CardContent>
      <CardFooter className="mt-4 justify-between text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{post.author}</span>
        <span>{post.date}</span>
      </CardFooter>
    </Card>
  );
}
