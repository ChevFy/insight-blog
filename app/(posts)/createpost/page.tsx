import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { CreatePostForm } from "@/components/posts/create-post-form"

export default function Page() {
    return (
        <>
            <header>
                <Navbar session={null} />
            </header>

            <main>
                <section className="w-full min-h-screen pt-24 pb-12">
                    <div className="mx-auto max-w-6xl px-6">
                        <div className="mt-12 grid gap-6">
                            <CreatePostForm />
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}
