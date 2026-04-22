import { LoginCard } from "@/components/auth/login-card";


export default function Page()
{
    return (
        <main className="relative min-h-screen overflow-hidden bg-background">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.14),transparent_35%),radial-gradient(circle_at_80%_80%,hsl(var(--primary)/0.12),transparent_45%)]" />

            <section className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
                <LoginCard />
            </section>
        </main>
    )
}