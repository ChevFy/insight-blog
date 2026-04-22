import { Button } from "@/components/ui/button";

export function NewsletterCta() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <div className="rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background p-10 md:p-14 text-center flex flex-col items-center gap-4">
        <h2 className="text-3xl md:text-4xl font-bold">Never miss a new post</h2>
        <p className="text-muted-foreground max-w-xl">
          Subscribe to the newsletter and get the best stories delivered
          straight to your inbox every week.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md mt-2">
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="flex-1 rounded-md border bg-background px-4 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </div>
  );
}
