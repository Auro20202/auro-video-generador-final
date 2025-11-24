"use client"

import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { useI18n } from "@/lib/i18n/context"

export function Footer() {
  const { language } = useI18n()

  const texts: Record<string, any> = {
    es: {
      description: "Generación de vídeos corporativos con IA para empresas modernas.",
      product: "Producto",
      howItWorks: "Cómo funciona",
      pricing: "Precios",
      benefits: "Beneficios",
      company: "Empresa",
      about: "Sobre nosotros",
      contact: "Contacto",
      blog: "Blog",
      legal: "Legal",
      terms: "Términos y condiciones",
      privacy: "Política de privacidad",
      cookies: "Cookies",
      rights: "Todos los derechos reservados."
    },
    en: {
      description: "AI-powered corporate video generation for modern businesses.",
      product: "Product",
      howItWorks: "How it works",
      pricing: "Pricing",
      benefits: "Benefits",
      company: "Company",
      about: "About us",
      contact: "Contact",
      blog: "Blog",
      legal: "Legal",
      terms: "Terms and conditions",
      privacy: "Privacy policy",
      cookies: "Cookies",
      rights: "All rights reserved."
    },
    fr: {
      description: "Génération de vidéos d'entreprise par IA pour les entreprises modernes.",
      product: "Produit",
      howItWorks: "Comment ça marche",
      pricing: "Tarifs",
      benefits: "Avantages",
      company: "Entreprise",
      about: "À propos",
      contact: "Contact",
      blog: "Blog",
      legal: "Légal",
      terms: "Conditions générales",
      privacy: "Politique de confidentialité",
      cookies: "Cookies",
      rights: "Tous droits réservés."
    },
    de: {
      description: "KI-gestützte Unternehmensvideos für moderne Unternehmen.",
      product: "Produkt",
      howItWorks: "Wie es funktioniert",
      pricing: "Preise",
      benefits: "Vorteile",
      company: "Unternehmen",
      about: "Über uns",
      contact: "Kontakt",
      blog: "Blog",
      legal: "Rechtliches",
      terms: "Allgemeine Geschäftsbedingungen",
      privacy: "Datenschutzerklärung",
      cookies: "Cookies",
      rights: "Alle Rechte vorbehalten."
    },
    pt: {
      description: "Geração de vídeos corporativos com IA para empresas modernas.",
      product: "Produto",
      howItWorks: "Como funciona",
      pricing: "Preços",
      benefits: "Benefícios",
      company: "Empresa",
      about: "Sobre nós",
      contact: "Contato",
      blog: "Blog",
      legal: "Legal",
      terms: "Termos e condições",
      privacy: "Política de privacidade",
      cookies: "Cookies",
      rights: "Todos os direitos reservados."
    }
  }

  const t = texts[language] || texts.es

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">AUro</h3>
            <p className="text-sm text-muted-foreground">
              {t.description}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.product}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#como-funciona" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.howItWorks}
                </a>
              </li>
              <li>
                <a href="#precios" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.pricing}
                </a>
              </li>
              <li>
                <a href="#beneficios" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.benefits}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.company}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.about}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.contact}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.blog}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.legal}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/legal/terminos" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.terms}
                </Link>
              </li>
              <li>
                <Link href="/legal/privacidad" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.privacy}
                </Link>
              </li>
              <li>
                <Link href="/legal/cookies" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.cookies}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2024 AUro. {t.rights}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-foreground transition-colors">
              LinkedIn
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Twitter
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              YouTube
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
