import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturedPosts } from "@/components/home/featured-posts";
import { auth } from "@/app/auth";
import FloatingButton from "@/components/floating-button";


export default async function Home() {
  const session = await auth()
  console.log(session)

  return (
    <>
      <header>
        <Navbar session={session} />
      </header>
      <main>
        <section className="w-full min-h-screen pt-24">
          <HeroSection />
          <FeaturedPosts />
          <FloatingButton/>
          {/* <NewsletterCta /> */}
    
        </section>
      </main>
      <Footer />
    </>
  );
}
