"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export function TestimonialSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border-2 border-primary/30">
                    <span className="text-3xl font-bold text-primary">JM</span>
                  </div>
                </div>
                <div className="flex-1">
                  <Quote className="w-8 h-8 text-primary/40 mb-4" />
                  <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                    "Implementar AUro ha sido la mejor inversión en PRL de este año.
                    Hemos reducido el tiempo de formación en un 90% y las auditorías
                    ahora son un trámite sencillo. La calidad de los vídeos es
                    indistinguible de una agencia."
                  </blockquote>
                  <div className="border-t border-border/50 pt-4">
                    <p className="font-semibold text-foreground">Julio Manso</p>
                    <p className="text-sm text-muted-foreground">CEO de Torrezama S.L.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
