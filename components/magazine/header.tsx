"use client"

import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="#cover" 
            className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
            aria-label="Let Music Move You home"
          >
            <span className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold text-lg">
              LM
            </span>
            <span className="hidden sm:block font-semibold">Let Music Move You</span>
          </Link>
          
          <nav className="flex items-center gap-6" aria-label="Magazine sections">
            <Link href="#contents" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contents
            </Link>
            <Link href="#tour" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Tour
            </Link>
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
              Features
            </Link>
            <Link href="#reader-access" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block">
              Reader Access
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
