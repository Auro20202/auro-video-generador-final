"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n/context"

type PricingTier = {
  name: string
  monthlyPrice: number
  description: Record<string, string>
  features: Record<string, string[]>
  highlighted: boolean
  badge?: Record<string, string>
}

const pricingTiers: PricingTier[] = [
  {
    name: "STARTER",
    monthlyPrice: 59,
    description: {
      es: "Para pymes muy pequeñas",
      en: "For very small businesses",
      fr: "Pour très petites entreprises",
      de: "Für sehr kleine Unternehmen",
      pt: "Para micro empresas"
    },
    features: {
      es: [
        "4 vídeos/mes",
        "Plantillas estándar",
        "Marca AUro obligatoria",
        "Resolución HD",
        "Soporte por email",
      ],
      en: [
        "4 videos/month",
        "Standard templates",
        "AUro branding required",
        "HD resolution",
        "Email support",
      ],
      fr: [
        "4 vidéos/mois",
        "Modèles standard",
        "Marquage AUro obligatoire",
        "Résolution HD",
        "Support par email",
      ],
      de: [
        "4 Videos/Monat",
        "Standard-Vorlagen",
        "AUro-Branding erforderlich",
        "HD-Auflösung",
        "E-Mail-Support",
      ],
      pt: [
        "4 vídeos/mês",
        "Modelos padrão",
        "Marca AUro obrigatória",
        "Resolução HD",
        "Suporte por email",
      ]
    },
    highlighted: false,
  },
  {
    name: "PRO",
    monthlyPrice: 149,
    description: {
      es: "Para departamentos internos",
      en: "For internal departments",
      fr: "Pour départements internes",
      de: "Für interne Abteilungen",
      pt: "Para departamentos internos"
    },
    features: {
      es: [
        "12 vídeos/mes",
        "Plantillas premium",
        "Marca AUro opcional",
        "Resolución 4K",
        "Prioridad en render",
        "Soporte prioritario",
      ],
      en: [
        "12 videos/month",
        "Premium templates",
        "AUro branding optional",
        "4K resolution",
        "Priority rendering",
        "Priority support",
      ],
      fr: [
        "12 vidéos/mois",
        "Modèles premium",
        "Marquage AUro optionnel",
        "Résolution 4K",
        "Rendu prioritaire",
        "Support prioritaire",
      ],
      de: [
        "12 Videos/Monat",
        "Premium-Vorlagen",
        "AUro-Branding optional",
        "4K-Auflösung",
        "Prioritäts-Rendering",
        "Prioritätssupport",
      ],
      pt: [
        "12 vídeos/mês",
        "Modelos premium",
        "Marca AUro opcional",
        "Resolução 4K",
        "Renderização prioritária",
        "Suporte prioritário",
      ]
    },
    highlighted: true,
    badge: {
      es: "Más Popular",
      en: "Most Popular",
      fr: "Plus Populaire",
      de: "Am Beliebtesten",
      pt: "Mais Popular"
    }
  },
  {
    name: "BUSINESS",
    monthlyPrice: 299,
    description: {
      es: "Para pymes grandes",
      en: "For large SMEs",
      fr: "Pour grandes PME",
      de: "Für große KMU",
      pt: "Para grandes PMEs"
    },
    features: {
      es: [
        "25 vídeos/mes",
        "Plantillas corporativas avanzadas",
        "Usuarios ilimitados",
        "Resolución 4K",
        "SLA 24-48h",
        "Soporte dedicado",
        "Integración básica",
      ],
      en: [
        "25 videos/month",
        "Advanced corporate templates",
        "Unlimited users",
        "4K resolution",
        "SLA 24-48h",
        "Dedicated support",
        "Basic integration",
      ],
      fr: [
        "25 vidéos/mois",
        "Modèles d'entreprise avancés",
        "Utilisateurs illimités",
        "Résolution 4K",
        "SLA 24-48h",
        "Support dédié",
        "Intégration de base",
      ],
      de: [
        "25 Videos/Monat",
        "Erweiterte Unternehmensvorlagen",
        "Unbegrenzte Benutzer",
        "4K-Auflösung",
        "SLA 24-48h",
        "Dedizierter Support",
        "Basis-Integration",
      ],
      pt: [
        "25 vídeos/mês",
        "Modelos corporativos avançados",
        "Usuários ilimitados",
        "Resolução 4K",
        "SLA 24-48h",
        "Suporte dedicado",
        "Integração básica",
      ]
    },
    highlighted: false,
  },
  {
    name: "ENTERPRISE",
    monthlyPrice: 599,
    description: {
      es: "Para industria, energía, logística",
      en: "For industry, energy, logistics",
      fr: "Pour industrie, énergie, logistique",
      de: "Für Industrie, Energie, Logistik",
      pt: "Para indústria, energia, logística"
    },
    features: {
      es: [
        "60 vídeos/mes",
        "Plantillas personalizadas",
        "Usuarios ilimitados",
        "Integraciones API",
        "SSO (Single Sign-On)",
        "Soporte prioritario 24/7",
        "Account manager dedicado",
        "SLA personalizado",
      ],
      en: [
        "60 videos/month",
        "Custom templates",
        "Unlimited users",
        "API integrations",
        "SSO (Single Sign-On)",
        "24/7 priority support",
        "Dedicated account manager",
        "Custom SLA",
      ],
      fr: [
        "60 vidéos/mois",
        "Modèles personnalisés",
        "Utilisateurs illimités",
        "Intégrations API",
        "SSO (Single Sign-On)",
        "Support prioritaire 24/7",
        "Gestionnaire de compte dédié",
        "SLA personnalisé",
      ],
      de: [
        "60 Videos/Monat",
        "Angepasste Vorlagen",
        "Unbegrenzte Benutzer",
        "API-Integrationen",
        "SSO (Single Sign-On)",
        "24/7 Prioritätssupport",
        "Dedizierter Account Manager",
        "Individuelles SLA",
      ],
      pt: [
        "60 vídeos/mês",
        "Modelos personalizados",
        "Usuários ilimitados",
        "Integrações API",
        "SSO (Single Sign-On)",
        "Suporte prioritário 24/7",
        "Gerente de conta dedicado",
        "SLA personalizado",
      ]
    },
    highlighted: false,
  },
]

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)
  const { language } = useI18n()

  const calculatePrice = (monthlyPrice: number) => {
    if (isAnnual) {
      return Math.round((monthlyPrice * 10) / 12)
    }
    return monthlyPrice
  }

  const calculateSavings = (monthlyPrice: number) => {
    return monthlyPrice * 2
  }

  const calculateAnnualTotal = (monthlyPrice: number) => {
    return monthlyPrice * 10
  }

  const texts: Record<string, any> = {
    es: {
      title: "Planes para cada necesidad",
      subtitle: "Elige el plan que mejor se adapte al tamaño y objetivos de tu empresa",
      monthly: "Facturación Mensual",
      annual: "Facturación Anual",
      save: "Ahorra 2 meses",
      saveAmount: "Ahorra",
      perMonth: "/mes",
      billedAnnually: "facturados anualmente",
      startNow: "Empezar ahora",
      customPlan: "¿Necesitas un plan personalizado?",
      contactUs: "Contáctanos"
    },
    en: {
      title: "Plans for every need",
      subtitle: "Choose the plan that best fits your company's size and goals",
      monthly: "Monthly Billing",
      annual: "Annual Billing",
      save: "Save 2 months",
      saveAmount: "Save",
      perMonth: "/month",
      billedAnnually: "billed annually",
      startNow: "Start now",
      customPlan: "Need a custom plan?",
      contactUs: "Contact us"
    },
    fr: {
      title: "Plans pour chaque besoin",
      subtitle: "Choisissez le plan qui correspond le mieux à la taille et aux objectifs de votre entreprise",
      monthly: "Facturation Mensuelle",
      annual: "Facturation Annuelle",
      save: "Économisez 2 mois",
      saveAmount: "Économisez",
      perMonth: "/mois",
      billedAnnually: "facturés annuellement",
      startNow: "Commencer maintenant",
      customPlan: "Besoin d'un plan personnalisé?",
      contactUs: "Contactez-nous"
    },
    de: {
      title: "Pläne für jeden Bedarf",
      subtitle: "Wählen Sie den Plan, der am besten zur Größe und den Zielen Ihres Unternehmens passt",
      monthly: "Monatliche Abrechnung",
      annual: "Jährliche Abrechnung",
      save: "Sparen Sie 2 Monate",
      saveAmount: "Sparen Sie",
      perMonth: "/Monat",
      billedAnnually: "jährlich abgerechnet",
      startNow: "Jetzt starten",
      customPlan: "Brauchen Sie einen individuellen Plan?",
      contactUs: "Kontaktieren Sie uns"
    },
    pt: {
      title: "Planos para cada necessidade",
      subtitle: "Escolha o plano que melhor se adapta ao tamanho e objetivos da sua empresa",
      monthly: "Faturamento Mensal",
      annual: "Faturamento Anual",
      save: "Economize 2 meses",
      saveAmount: "Economize",
      perMonth: "/mês",
      billedAnnually: "faturados anualmente",
      startNow: "Começar agora",
      customPlan: "Precisa de um plano personalizado?",
      contactUs: "Entre em contato"
    }
  }

  const t = texts[language] || texts.es

  return (
    <section id="precios" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t.subtitle}
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={cn("text-sm", !isAnnual && "font-semibold")}>
              {t.monthly}
            </span>
            <Switch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-primary"
            />
            <span className={cn("text-sm", isAnnual && "font-semibold")}>
              {t.annual}
              <span className="ml-1 text-primary">({t.save})</span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className={cn(
                  "h-full relative border-border transition-all duration-300",
                  tier.highlighted
                    ? "border-primary scale-105"
                    : "hover:border-primary/50"
                )}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      {tier.badge[language] || tier.badge.es}
                    </Badge>
                  </div>
                )}
                {isAnnual && (
                  <div className="absolute -top-3 -right-3">
                    <Badge variant="outline" className="bg-background border-primary text-primary px-3 py-1">
                      {t.saveAmount} €{calculateSavings(tier.monthlyPrice)}
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-sm font-semibold text-muted-foreground mb-2">
                    {tier.name}
                  </CardTitle>
                  <div className="mb-2">
                    <span className="text-4xl font-bold">
                      €{calculatePrice(tier.monthlyPrice)}
                    </span>
                    <span className="text-muted-foreground">{t.perMonth}</span>
                  </div>
                  {isAnnual && (
                    <p className="text-xs text-muted-foreground">
                      €{calculateAnnualTotal(tier.monthlyPrice)} {t.billedAnnually}
                    </p>
                  )}
                  <p className="text-sm text-muted-foreground mt-2">
                    {tier.description[language] || tier.description.es}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {(tier.features[language] || tier.features.es).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/signup">
                    <Button
                      className={cn(
                        "w-full",
                        tier.highlighted
                          ? "bg-primary hover:bg-primary/90"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      )}
                    >
                      {t.startNow}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            {t.customPlan}{" "}
            <a
              href="#"
              className="text-primary hover:underline font-semibold"
            >
              {t.contactUs}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
