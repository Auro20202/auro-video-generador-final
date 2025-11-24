"use client"

import { motion } from "framer-motion"

const companies = [
  "Torrezama S.L.",
  "Industrias Metalúrgicas",
  "Logística Norte",
  "Constructora Avanzada",
  "Energías Renovables S.A.",
  "Manufactura Industrial",
  "Transportes Globales",
]

export function LogoMarquee() {
  return (
    <section className="py-16 border-y border-border/50 bg-muted/20">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Empresas que confían en la seguridad inteligente
        </p>
        <div className="relative overflow-hidden">
          <div className="flex">
            <motion.div
              className="flex gap-12 pr-12"
              animate={{
                x: [0, -100 * companies.length],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              }}
            >
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center min-w-[200px]"
                >
                  <span className="text-lg font-semibold text-muted-foreground/60 whitespace-nowrap">
                    {company}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
