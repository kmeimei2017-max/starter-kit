import Link from "next/link"
import { ArrowRight, Zap, Shield, Palette, Layers, Moon, Smartphone } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative border-b border-border/40 py-20 md:py-32">
          <div className="container max-w-screen-2xl px-4 md:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-4 inline-block">
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  Modern Starter Kit
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Build web apps{" "}
                <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                  faster
                </span>
              </h1>

              <p className="mt-6 text-lg text-muted-foreground">
                Next.js 16 + React 19 + Tailwind CSS + shadcn/ui. Everything you need to start building.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="#features"
                  className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="border-b border-border/40 py-20 md:py-32">
          <div className="container max-w-screen-2xl px-4 md:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything included
              </h2>
              <p className="mt-4 text-muted-foreground">
                A complete toolkit for modern web development
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1: Fast */}
              <div className="rounded-lg border border-border/40 bg-card p-6">
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-2">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Lightning Fast</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Next.js 16 with server components for optimal performance
                </p>
              </div>

              {/* Feature 2: Type Safe */}
              <div className="rounded-lg border border-border/40 bg-card p-6">
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-2">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Type Safe</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Full TypeScript support out of the box
                </p>
              </div>

              {/* Feature 3: Beautiful UI */}
              <div className="rounded-lg border border-border/40 bg-card p-6">
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-2">
                  <Palette className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Beautiful UI</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  shadcn/ui components + Tailwind CSS styling
                </p>
              </div>

              {/* Feature 4: Component Library */}
              <div className="rounded-lg border border-border/40 bg-card p-6">
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-2">
                  <Layers className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Component Library</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Pre-built accessible components ready to use
                </p>
              </div>

              {/* Feature 5: Dark Mode */}
              <div className="rounded-lg border border-border/40 bg-card p-6">
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-2">
                  <Moon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Dark Mode</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Built-in theme switching with next-themes
                </p>
              </div>

              {/* Feature 6: Responsive */}
              <div className="rounded-lg border border-border/40 bg-card p-6">
                <div className="mb-4 inline-block rounded-lg bg-primary/10 p-2">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Fully Responsive</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Mobile-first design approach included
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-b border-border/40 py-20 md:py-32">
          <div className="container max-w-screen-2xl px-4 md:px-8">
            <div className="rounded-lg border border-border/40 bg-card p-8 md:p-12">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Ready to build?
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Start with this starter kit and ship your project faster than ever
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Link
                    href="#"
                    className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Start Building
                  </Link>
                  <a
                    href="https://nextjs.org/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    Read Docs
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
