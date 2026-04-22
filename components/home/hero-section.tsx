import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 flex flex-col items-center text-center gap-6">
      <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm text-muted-foreground">
        <Sparkles className="h-4 w-4 text-primary" />
        lorem test
      </div>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl">
        Stories, ideas, and insights that{" "}
        <span className="text-primary">spark curiosity</span>
      </h1>
      <p className="text-lg text-muted-foreground max-w-2xl">
       Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae voluptates nemo, neque impedit quis error nesciunt officiis debitis distinctio temporibus totam mollitia asperiores odio! Dolorem officiis quis delectus architecto magni!
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Button asChild size="lg">
          <Link href="/">
            Start Reading <ArrowRight className="ml-1" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Browse Categories</Link>
        </Button>
      </div>
    </div>
  );
}
