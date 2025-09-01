'use client'
import { Button } from "@/components/ui/button"
import { Shield, Phone, Menu, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image src='/logo.jpeg' alt="Logo" width={60}
            height={60} className="rounded-lg"  />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <a
            href="#services"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Services
          </a>
          <a
            href="#industries"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Industries
          </a>
          <a
            href="#why-us"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Why Us
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden sm:flex items-center space-x-2">
          <Button variant="outline" size="sm" className="bg-transparent">
            <Phone className="h-4 w-4 mr-2" />
            Talk to Experts
          </Button>
          <Button size="sm" className="bg-accent hover:bg-accent/90">
            <Shield className="h-4 w-4 mr-2" />
            Book Audit
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-accent/10"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t bg-background/95 px-4 py-4 space-y-4">
          <nav className="flex flex-col space-y-3">
            <a
              href="#services"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a
              href="#industries"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Industries
            </a>
            <a
              href="#why-us"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Why Us
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </nav>

          {/* Mobile Buttons */}
          <div className="flex flex-col gap-2">
            <Button variant="outline" size="sm" className="bg-transparent w-full">
              <Phone className="h-4 w-4 mr-2" />
              Talk to Experts
            </Button>
            <Button size="sm" className="bg-accent hover:bg-accent/90 w-full">
              <Shield className="h-4 w-4 mr-2" />
              Book Audit
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
