"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
// import { useTheme } from "./theme-provider"

const navLinks = [
  { name: "Accueil", href: "#" },
  { name: "À Propos", href: "#about" },
  { name: "Galerie", href: "#gallery" },
  { name: "Services", href: "#services" },
  { name: "Adhésion", href: "#membership" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  // const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center bg-primary/10">
              <span className="font-serif text-primary text-xl font-bold">HC</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-xl text-foreground tracking-wide font-semibold">The Heritage Club</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-foreground/80 hover:text-primary transition-colors text-sm tracking-widest uppercase"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
              aria-label="Toggle theme"
            >
              {mounted ? theme === "dark" ? <Sun size={20} /> : <Moon size={20} /> : <div className="w-5 h-5" />}
            </button> */}
            <Link
              href="#contact"
              className="px-6 py-2.5 bg-primary text-primary-foreground text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors"
            >
              Devenir Membre
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {/* <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border hover:border-primary"
              aria-label="Toggle theme"
            >
              {mounted ? (
                theme === "dark" ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )
              ) : (
                <div className="w-[18px] h-[18px]" />
              )}
            </button> */}
            <button className="text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-foreground/80 hover:text-primary transition-colors text-sm tracking-widest uppercase"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              className="block px-6 py-2.5 bg-primary text-primary-foreground text-sm tracking-widest uppercase text-center"
              onClick={() => setIsOpen(false)}
            >
              Devenir Membre
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
