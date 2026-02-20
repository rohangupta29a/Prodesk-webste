
"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const logo = PlaceHolderImages.find(img => img.id === 'app-logo')

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-4 md:px-12",
        scrolled 
          ? "bg-background/90 backdrop-blur-xl py-2 shadow-xl border-b border-primary/10" 
          : "bg-transparent py-2"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative h-24 w-24 md:h-32 md:w-32 overflow-hidden rounded-xl transition-all duration-500 group-hover:scale-110">
            <Image 
              src={logo?.imageUrl || "https://picsum.photos/seed/logo/128/128"}
              alt="Prodesk IT Logo"
              fill
              className="object-contain"
              data-ai-hint="company logo"
              priority
            />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tight">
            Prodesk <span className="text-primary transition-colors group-hover:text-accent">IT</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-bold text-xs uppercase tracking-widest hover:text-primary transition-all duration-200 relative group/link py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover/link:w-full" />
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 pl-4 border-l border-border/50">
            <ThemeToggle />
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 h-10 font-bold transition-all duration-300 hover:scale-105 active:scale-95">
              Contact Us
            </Button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            className="h-10 w-10 rounded-full hover:bg-primary/10"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-2xl border-b shadow-2xl transition-all duration-500 overflow-hidden",
          isOpen ? "max-h-[500px] opacity-100 py-8" : "max-h-0 opacity-0 py-0"
        )}
      >
        <div className="flex flex-col items-center gap-6 px-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-xl font-headline font-semibold hover:text-primary transition-all duration-200"
            >
              {link.name}
            </Link>
          ))}
          <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-14 text-lg font-bold">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  )
}
