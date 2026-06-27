import Link from "next/link"
import { siteConfig } from "@/lib/config"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 py-6 md:py-8">
      <div className="container max-w-screen-2xl px-4 md:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 mb-8">
          {/* About */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">{siteConfig.name}</h3>
            <p className="text-xs text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#features"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Social</h4>
            <ul className="space-y-2 text-xs">
              {siteConfig.links.github && (
                <li>
                  <Link
                    href={siteConfig.links.github}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </Link>
                </li>
              )}
              {siteConfig.links.twitter && (
                <li>
                  <Link
                    href={siteConfig.links.twitter}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter
                  </Link>
                </li>
              )}
              {siteConfig.links.linkedin && (
                <li>
                  <Link
                    href={siteConfig.links.linkedin}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Legal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mb-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; 2024 {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js, React, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
