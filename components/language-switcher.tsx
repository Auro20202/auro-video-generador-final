"use client"

import { useEffect, useState } from 'react'
import { Globe, Check } from 'lucide-react'
import { useI18n } from '@/lib/i18n/context'
import { languages, Language } from '@/lib/i18n/translations'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

export function LanguageSwitcher() {
  const { language, setLanguage } = useI18n()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="gap-2 text-slate-400">
        <Globe className="w-4 h-4" />
        <span className="text-sm">Español</span>
      </Button>
    )
  }

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 text-slate-300 hover:text-white transition-colors">
          <Globe className="w-4 h-4" />
          <span className="text-sm hidden sm:inline">{currentLanguage.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44 bg-slate-900 border-slate-800">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className="cursor-pointer text-slate-300 hover:text-white hover:bg-slate-800 focus:bg-slate-800 focus:text-white"
          >
            <span className="flex items-center justify-between w-full">
              <span>{lang.name}</span>
              {language === lang.code && (
                <Check className="w-4 h-4 text-cyan-500" />
              )}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
