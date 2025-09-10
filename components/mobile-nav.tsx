"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Bot, Menu, X } from "lucide-react"
import Link from "next/link"

interface MobileNavProps {
  currentPage?: string
}

export function MobileNav({ currentPage }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About Us" },
    { href: "/chatbot", label: "Chatbot" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden p-2 rounded-lg bg-white border border-gray-200 hover:border-green-800 transition-colors shadow-md"
        aria-label="Toggle mobile menu"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <Menu className="w-6 h-6 text-black" />
        )}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300"
            onClick={toggleMenu}
          />
          
          {/* Menu Panel */}
          <div className="absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-white/90 backdrop-blur-md border-l border-gray-200 shadow-2xl">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <Link href="/" className="flex items-center">
                  <img src="/image-removebg-preview.png" alt="CallMint.tech Logo" className="h-12 w-auto" />
                </Link>
                <button
                  onClick={toggleMenu}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 text-black" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-4 mb-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={toggleMenu}
                    className={`block px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      currentPage === item.href
                        ? "bg-green-50 text-green-800 border border-green-200"
                        : "text-black hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Login Button */}
              <Link href="/login" onClick={toggleMenu}>
                <Button variant="outline" className="w-full mb-3 border-green-500 text-green-600 hover:bg-green-50 font-semibold">
                  Login
                </Button>
              </Link>

              {/* CTA Button */}
              <Link href="/pricing" onClick={toggleMenu}>
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold green-glow">
                  Try Now
                </Button>
              </Link>

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="space-y-3 text-sm text-black">
                  <p className="flex items-center">
                    <span className="text-green-800 mr-2">📞</span>
                    +18202808433
                  </p>
                  <p className="flex items-center">
                    <span className="text-green-800 mr-2">📧</span>
                    info@callmint.tech
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
