"use client"

import { motion } from "framer-motion"
import {
  Zap,
  TrendingUp,
  Shield,
  Palette,
  Target,
  DollarSign,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n/context"


export function BenefitsSection() {
  const { language } = useI18n()

  const localBenefits: Record<string, any[]> = {
    es: [
      {
        icon: Zap,
        title: "Vídeos profesionales en segundos",
        description: "Crea contenido de alta calidad en minutos, no en días o semanas."
      },
      {
        icon: TrendingUp,
        title: "Escalable sin límites",
        description: "Produce tantos vídeos como necesites sin contratar equipos adicionales."
      },
      {
        icon: Shield,
        title: "Cumple normativas automáticamente",
        description: "Asegura el cumplimiento de PRL y estándares corporativos en cada vídeo."
      },
      {
        icon: Palette,
        title: "Consistencia visual garantizada",
        description: "Mantén la identidad de marca uniforme en todo tu contenido corporativo."
      },
      {
        icon: Target,
        title: "Retención alta del contenido",
        description: "Los vídeos mejoran la retención del conocimiento hasta un 95% frente al texto."
      },
      {
        icon: DollarSign,
        title: "Reducción de costes significativa",
        description: "Ahorra hasta un 80% en producción de vídeo comparado con métodos tradicionales."
      }
    ],
    en: [
      {
        icon: Zap,
        title: "Professional videos in seconds",
        description: "Create high-quality content in minutes, not days or weeks."
      },
      {
        icon: TrendingUp,
        title: "Unlimited scalability",
        description: "Produce as many videos as you need without hiring additional teams."
      },
      {
        icon: Shield,
        title: "Automatic compliance",
        description: "Ensure compliance with safety and corporate standards in every video."
      },
      {
        icon: Palette,
        title: "Guaranteed visual consistency",
        description: "Maintain uniform brand identity across all your corporate content."
      },
      {
        icon: Target,
        title: "High content retention",
        description: "Videos improve knowledge retention by up to 95% compared to text."
      },
      {
        icon: DollarSign,
        title: "Significant cost reduction",
        description: "Save up to 80% on video production compared to traditional methods."
      }
    ],
    fr: [
      {
        icon: Zap,
        title: "Vidéos professionnelles en secondes",
        description: "Créez du contenu de haute qualité en minutes, pas en jours ou semaines."
      },
      {
        icon: TrendingUp,
        title: "Évolutivité illimitée",
        description: "Produisez autant de vidéos que nécessaire sans embaucher d'équipes supplémentaires."
      },
      {
        icon: Shield,
        title: "Conformité automatique",
        description: "Assurez la conformité aux normes de sécurité et d'entreprise dans chaque vidéo."
      },
      {
        icon: Palette,
        title: "Cohérence visuelle garantie",
        description: "Maintenez une identité de marque uniforme dans tout votre contenu d'entreprise."
      },
      {
        icon: Target,
        title: "Rétention de contenu élevée",
        description: "Les vidéos améliorent la rétention des connaissances jusqu'à 95% par rapport au texte."
      },
      {
        icon: DollarSign,
        title: "Réduction significative des coûts",
        description: "Économisez jusqu'à 80% sur la production vidéo par rapport aux méthodes traditionnelles."
      }
    ],
    de: [
      {
        icon: Zap,
        title: "Professionelle Videos in Sekunden",
        description: "Erstellen Sie hochwertige Inhalte in Minuten, nicht in Tagen oder Wochen."
      },
      {
        icon: TrendingUp,
        title: "Unbegrenzte Skalierbarkeit",
        description: "Produzieren Sie so viele Videos wie nötig, ohne zusätzliche Teams einzustellen."
      },
      {
        icon: Shield,
        title: "Automatische Compliance",
        description: "Stellen Sie die Einhaltung von Sicherheits- und Unternehmensstandards in jedem Video sicher."
      },
      {
        icon: Palette,
        title: "Garantierte visuelle Konsistenz",
        description: "Bewahren Sie eine einheitliche Markenidentität in allen Ihren Unternehmensinhalten."
      },
      {
        icon: Target,
        title: "Hohe Content-Retention",
        description: "Videos verbessern die Wissensretention um bis zu 95% im Vergleich zu Text."
      },
      {
        icon: DollarSign,
        title: "Erhebliche Kostenreduzierung",
        description: "Sparen Sie bis zu 80% bei der Videoproduktion im Vergleich zu traditionellen Methoden."
      }
    ],
    pt: [
      {
        icon: Zap,
        title: "Vídeos profissionais em segundos",
        description: "Crie conteúdo de alta qualidade em minutos, não em dias ou semanas."
      },
      {
        icon: TrendingUp,
        title: "Escalabilidade ilimitada",
        description: "Produza quantos vídeos precisar sem contratar equipes adicionais."
      },
      {
        icon: Shield,
        title: "Conformidade automática",
        description: "Garanta a conformidade com padrões de segurança e corporativos em cada vídeo."
      },
      {
        icon: Palette,
        title: "Consistência visual garantida",
        description: "Mantenha identidade de marca uniforme em todo seu conteúdo corporativo."
      },
      {
        icon: Target,
        title: "Alta retenção de conteúdo",
        description: "Vídeos melhoram a retenção de conhecimento em até 95% comparado ao texto."
      },
      {
        icon: DollarSign,
        title: "Redução significativa de custos",
        description: "Economize até 80% na produção de vídeo comparado aos métodos tradicionais."
      }
    ]
  }

  const currentBenefits = localBenefits[language] || localBenefits.es

  const titles: Record<string, { main: string, sub: string }> = {
    es: {
      main: "Por qué elegir AUro",
      sub: "Transforma tu comunicación corporativa con tecnología de vanguardia"
    },
    en: {
      main: "Why choose AUro",
      sub: "Transform your corporate communication with cutting-edge technology"
    },
    fr: {
      main: "Pourquoi choisir AUro",
      sub: "Transformez votre communication d'entreprise avec une technologie de pointe"
    },
    de: {
      main: "Warum AUro wählen",
      sub: "Transformieren Sie Ihre Unternehmenskommunikation mit modernster Technologie"
    },
    pt: {
      main: "Por que escolher AUro",
      sub: "Transforme sua comunicação corporativa com tecnologia de ponta"
    }
  }

  const currentTitle = titles[language] || titles.es

  return (
    <section id="beneficios" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {currentTitle.main}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {currentTitle.sub}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {currentBenefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-border hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
