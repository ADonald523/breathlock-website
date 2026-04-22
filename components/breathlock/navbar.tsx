"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import type { PageId } from "@/app/page"

interface NavbarProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
}

const navLinks: { id: PageId; label: string }[] = [
  { id: "accueil", label: "Accueil" },
  { id: "produit", label: "Le produit" },
  { id: "comment-ca-marche", label: "Comment ça marche" },
  { id: "application", label: "L'application" },
  { id: "projet", label: "Le projet" },
  { id: "contact", label: "Contact" },
]

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavigate = (page: PageId) => {
    onNavigate(page)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <nav className="sticky top-0 z-50 bg-[#0D1B2A] border-b border-[#2A4A6A] backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavigate("accueil")}
            className="flex items-center gap-2 text-xl font-bold text-white hover:text-[#00B4D8] transition-colors"
          >
            <span className="text-2xl">🔒</span>
            <span>BreathLock</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === link.id
                    ? "text-[#00B4D8]"
                    : "text-[#9ABCDE] hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigate("contact")}
              className="ml-4 px-4 py-2 bg-[#0F6E56] text-white text-sm font-medium rounded-lg hover:bg-[#0d5a47] transition-colors"
            >
              Nous contacter
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#9ABCDE] hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#2A4A6A]">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavigate(link.id)}
                  className={`text-left px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    currentPage === link.id
                      ? "text-[#00B4D8] bg-[#1E3A5F]"
                      : "text-[#9ABCDE] hover:text-white hover:bg-[#1E3A5F]"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavigate("contact")}
                className="mx-4 mt-2 px-4 py-2 bg-[#0F6E56] text-white text-sm font-medium rounded-lg hover:bg-[#0d5a47] transition-colors text-center"
              >
                Nous contacter
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
