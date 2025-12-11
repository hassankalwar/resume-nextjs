"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import { Menu, X } from "lucide-react"
import { Flame } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl transition-colors duration-300">
      <div className="container mx-auto flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          Ali H<span className="text-primary">.</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={isHome ? link.href : `/${link.href === "/" ? "" : link.href}`}
              className="hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center md:flex gap-3">
            <Button size="sm" variant="secondary" asChild>
              <Link href="https://www.linkedin.com/in/ali-hassan-kalwar/" target="_blank">LinkedIn</Link>
            </Button>
            <Button size="sm" variant="secondary" asChild>
              <Link href="https://www.kaggle.com/alikalwar" target="_blank">Kaggle</Link>
            </Button>
            <Button size="sm" variant="secondary" asChild>
              <Link href="https://github.com/hassankalwar" target="_blank">GitHub</Link>
            </Button>
            <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/hire-me"><Flame className="h-5 w-5" />Hire Me</Link>
            </Button>
          </div>
          <ModeToggle />
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={isHome ? link.href : `/${link.href === "/" ? "" : link.href}`}
              className="block hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex gap-1">
            <Button size="sm" variant="secondary" className="mt-3">
              <Link href="https://www.linkedin.com/in/ali-hassan-kalwar/" target="_blank">LinkedIn</Link>
            </Button>
            <Button size="sm" variant="secondary" className="mt-3">
              <Link href="https://www.kaggle.com/alikalwar" target="_blank">Kaggle</Link>
            </Button>
            <Button size="sm" variant="secondary" className="mt-3">
              <Link href="https://github.com/hassankalwar" target="_blank">GitHub</Link>
            </Button>
          </div>
          <Button className=" w-max mt-1 bg-blue-600 hover:bg-blue-700 text-white" asChild>
            <Link href="/hire-me" onClick={() => setMobileMenuOpen(false)}>
              <Flame className="h-5 w-5" />Hire Me
            </Link>
          </Button>
        </div>
      )}
    </header>
  )
}
