import type { SiteConfig, NavItem } from "@/types"

export const siteConfig: SiteConfig = {
  name: "Ra Review",
  description: "Modern Web Starter Kit - Next.js 16 + React 19",
  url: "https://ra-review.com",
  links: {
    github: "https://github.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
}

export const mainNav: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Features",
    href: "/#features",
  },
  {
    title: "Docs",
    href: "#",
    disabled: true,
  },
  {
    title: "로그인",
    href: "/login",
  },
]
