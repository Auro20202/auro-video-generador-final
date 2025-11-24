"use client"

import { useState, useEffect } from 'react'
import { X, Cookie } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setTimeout(() => setShow(true), 1000)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShow(false)
  }

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-in slide-in-from-bottom duration-500">
      <div className="max-w-6xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex items-start gap-4 flex-1">
              <div className="mt-1">
                <Cookie className="w-6 h-6 text-cyan-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg mb-2">
                  Cookies y Privacidad
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Usamos cookies para mejorar tu experiencia, analizar el tráfico y personalizar el contenido.
                  Al continuar navegando, aceptas nuestra política de cookies.{' '}
                  <a href="/privacy" className="text-cyan-500 hover:text-cyan-400 underline">
                    Más información
                  </a>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Button
                onClick={declineCookies}
                variant="ghost"
                className="flex-1 md:flex-initial text-slate-400 hover:text-white hover:bg-slate-800"
              >
                Rechazar
              </Button>
              <Button
                onClick={acceptCookies}
                className="flex-1 md:flex-initial bg-cyan-500 hover:bg-cyan-400 text-black font-medium"
              >
                Aceptar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
