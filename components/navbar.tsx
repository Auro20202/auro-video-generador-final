"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useI18n } from "@/lib/i18n/context"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useI18n()

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="h-8 w-8 text-blue-500" />
              <div className="absolute inset-0 bg-blue-500/20 blur-xl group-hover:blur-2xl transition-all"></div>
            </div>
            <span className="text-2xl font-bold text-white">AUro</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => scrollToSection("como-funciona")}
              className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all"
            >
              {t.navbar.features}
            </button>
            <button
              onClick={() => scrollToSection("precios")}
              className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all"
            >
              {t.navbar.pricing}
            </button>
            <button
              onClick={() => scrollToSection("beneficios")}
              className="px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all"
            >
              {t.navbar.about}
            </button>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/login">
              <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800/50">
                {t.common.login}
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white font-medium">
                {t.navbar.getStarted}
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden text-slate-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-6 space-y-4 border-t border-slate-800/50">
            <button
              onClick={() => scrollToSection("como-funciona")}
              className="block w-full text-left py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg px-4 transition-all"
            >
              {t.navbar.features}
            </button>
            <button
              onClick={() => scrollToSection("precios")}
              className="block w-full text-left py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg px-4 transition-all"
            >
              {t.navbar.pricing}
            </button>
            <button
              onClick={() => scrollToSection("beneficios")}
              className="block w-full text-left py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg px-4 transition-all"
            >
              {t.navbar.about}
            </button>
            <div className="pt-4 border-t border-slate-800/50 flex flex-col gap-3">
              <LanguageSwitcher />
              <Link href="/login">
                <Button variant="ghost" className="w-full text-slate-300 hover:text-white hover:bg-slate-800/50">
                  {t.common.login}
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium">
                  {t.navbar.getStarted}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
