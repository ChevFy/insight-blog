import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { PostCard } from "@/components/home/post-card";
import { featuredPosts } from "@/lib/data/posts";

export function FeaturedPosts() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 text-primary mb-2">
            <TrendingUp className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Featured
            </span>
          </div>
          <h2 className="text-3xl font-bold">Latest Posts</h2>
        </div>
        <Link
          href="/"
          className="text-sm font-medium text-primary hover:underline hidden sm:inline-flex items-center gap-1"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
