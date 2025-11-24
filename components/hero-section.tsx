"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n/context"

export function HeroSection() {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const { t } = useI18n()

  const videoTypes = [
    { key: 'safety', label: t.hero.videoTypes.safety },
    { key: 'procedures', label: t.hero.videoTypes.procedures },
    { key: 'training', label: t.hero.videoTypes.training },
    { key: 'onboarding', label: t.hero.videoTypes.onboarding },
    { key: 'audits', label: t.hero.videoTypes.audits },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.15),transparent)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            {t.hero.title}{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">{t.hero.professional}</span>{" "}
            {t.hero.inSeconds}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-400 mb-8 leading-relaxed max-w-3xl mx-auto"
          >
            {t.hero.subtitle}. {t.hero.noCameras}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-12"
          >
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white text-lg px-10 py-7 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 transition-all"
              >
                {t.hero.cta}
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-lg font-semibold mb-4 text-white">
              {t.hero.selectType}
            </h3>
            <div className="flex flex-wrap gap-3 justify-center mb-6">
              {videoTypes.map((type) => (
                <button
                  key={type.key}
                  onClick={() => setSelectedType(type.key)}
                  className={cn(
                    "px-5 py-2.5 rounded-lg border transition-all duration-300 text-sm font-medium",
                    selectedType === type.key
                      ? "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/30"
                      : "bg-slate-800/50 border-slate-700 hover:border-blue-500/50 text-slate-300 hover:text-white"
                  )}
                >
                  {type.label}
                </button>
              ))}
            </div>
            <Link href="/signup">
              <Button
                size="lg"
                className={cn(
                  "w-full md:w-auto transition-all duration-300 font-semibold",
                  selectedType
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-slate-800 text-slate-400 cursor-not-allowed"
                )}
                disabled={!selectedType}
              >
                {t.hero.generateDemo}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
