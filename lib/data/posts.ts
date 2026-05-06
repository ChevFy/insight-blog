// import type { Post } from "@/lib/types";
import prisma from "../prisma";


export const featuredPosts = await prisma.post.findMany({
  where: { published: true },
  orderBy: { createdAt: 'desc' },
  take: 3,    // LIMIT 10
})



// export const featuredPosts: Post[] = [
//   {
//     id: 1,
//     title: "The Future of Web Development in 2026",
//     excerpt:
//       "Exploring the latest trends, tools, and frameworks that are shaping the web development landscape this year.",
//     category: "Technology",
//     date: "Apr 20, 2026",
//     author: "Alex Chen",
//   },
//   {
//     id: 2,
//     title: "Designing for Accessibility: A Practical Guide",
//     excerpt:
//       "How to build inclusive digital experiences that work for everyone, with actionable tips and real-world examples.",
//     category: "Design",
//     date: "Apr 18, 2026",
//     author: "Maya Patel",
//   },
//   {
//     id: 3,
//     title: "Understanding Server Components in Next.js",
//     excerpt:
//       "A deep dive into React Server Components and how they change the way we think about modern web apps.",
//     category: "Technology",
//     date: "Apr 15, 2026",
//     author: "Jordan Lee",
//   },
// ];

