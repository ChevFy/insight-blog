import { RegisterCard } from "@/components/auth/register-card";


export default function Page()
{
    return (
        <main className="relative min-h-screen overflow-hidden bg-background">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_18%,hsl(var(--primary)/0.16),transparent_36%),radial-gradient(circle_at_10%_80%,hsl(var(--primary)/0.10),transparent_44%)]" />

            <section className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
                <RegisterCard />
            </section>
        </main>
    )
}