import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturedPosts } from "@/components/home/featured-posts";
import { NewsletterCta } from "@/components/home/newsletter-cta";

export default function Home() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <section className="w-full min-h-screen pt-24">
          <HeroSection />
          <FeaturedPosts />
          {/* <NewsletterCta /> */}
        </section>
      </main>
      <Footer />
    </>
  );
}
