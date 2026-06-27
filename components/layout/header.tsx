import Link from "next/link"
import { siteConfig, mainNav } from "@/lib/config"
import { ModeToggle } from "@/components/mode-toggle"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Separator } from "@/components/ui/separator"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <span className="text-sm font-bold text-primary-foreground">RA</span>
          </div>
          <span className="hidden font-bold sm:inline-block">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {mainNav.map(
            (item) =>
              !item.disabled && (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-primary/80"
                >
                  {item.title}
                </Link>
              )
          )}
        </nav>

        {/* Right side - Theme Toggle & Mobile Menu */}
        <div className="flex items-center space-x-2">
          <ModeToggle />
          <MobileNav items={mainNav} />
        </div>
      </div>
    </header>
  )
}
