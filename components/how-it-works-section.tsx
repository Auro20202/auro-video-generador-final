"use client"

import { motion } from "framer-motion"
import { FileText, Cpu, Download } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n/context"

export function HowItWorksSection() {
  const { language } = useI18n()

  const localSteps: Record<string, any[]> = {
    es: [
      {
        icon: FileText,
        title: "Escribe tu contenido",
        description: "Explica el procedimiento de seguridad, protocolo operativo o formación que necesitas. Simplemente describe lo que quieres comunicar."
      },
      {
        icon: Cpu,
        title: "AUro genera todo automáticamente",
        description: "Nuestra IA propietaria genera el guion, síntesis de voz neuronal ultra-realista y montaje de vídeo automatizado en la nube."
      },
      {
        icon: Download,
        title: "Recibe tu vídeo listo para usar",
        description: "En cuestión de minutos, obtienes un vídeo profesional, listo para compartir con tu equipo o integrar en tu plataforma de formación."
      }
    ],
    en: [
      {
        icon: FileText,
        title: "Write your content",
        description: "Explain the safety procedure, operational protocol or training you need. Simply describe what you want to communicate."
      },
      {
        icon: Cpu,
        title: "AUro generates everything automatically",
        description: "Our proprietary AI generates the script, ultra-realistic neural voice synthesis and automated video editing in the cloud."
      },
      {
        icon: Download,
        title: "Receive your ready-to-use video",
        description: "In a matter of minutes, you get a professional video, ready to share with your team or integrate into your training platform."
      }
    ],
    fr: [
      {
        icon: FileText,
        title: "Rédigez votre contenu",
        description: "Expliquez la procédure de sécurité, le protocole opérationnel ou la formation dont vous avez besoin. Décrivez simplement ce que vous voulez communiquer."
      },
      {
        icon: Cpu,
        title: "AUro génère tout automatiquement",
        description: "Notre IA propriétaire génère le script, la synthèse vocale neuronale ultra-réaliste et le montage vidéo automatisé dans le cloud."
      },
      {
        icon: Download,
        title: "Recevez votre vidéo prête à l'emploi",
        description: "En quelques minutes, vous obtenez une vidéo professionnelle, prête à partager avec votre équipe ou à intégrer dans votre plateforme de formation."
      }
    ],
    de: [
      {
        icon: FileText,
        title: "Schreiben Sie Ihren Inhalt",
        description: "Erklären Sie das Sicherheitsverfahren, Betriebsprotokoll oder die Schulung, die Sie benötigen. Beschreiben Sie einfach, was Sie kommunizieren möchten."
      },
      {
        icon: Cpu,
        title: "AUro generiert alles automatisch",
        description: "Unsere proprietäre KI generiert das Drehbuch, ultra-realistische neuronale Sprachsynthese und automatisierte Videobearbeitung in der Cloud."
      },
      {
        icon: Download,
        title: "Erhalten Sie Ihr einsatzbereites Video",
        description: "In wenigen Minuten erhalten Sie ein professionelles Video, bereit zum Teilen mit Ihrem Team oder zur Integration in Ihre Schulungsplattform."
      }
    ],
    pt: [
      {
        icon: FileText,
        title: "Escreva seu conteúdo",
        description: "Explique o procedimento de segurança, protocolo operacional ou treinamento que você precisa. Simplesmente descreva o que deseja comunicar."
      },
      {
        icon: Cpu,
        title: "AUro gera tudo automaticamente",
        description: "Nossa IA proprietária gera o roteiro, síntese de voz neural ultra-realista e edição de vídeo automatizada na nuvem."
      },
      {
        icon: Download,
        title: "Receba seu vídeo pronto para usar",
        description: "Em questão de minutos, você obtém um vídeo profissional, pronto para compartilhar com sua equipe ou integrar em sua plataforma de treinamento."
      }
    ]
  }

  const currentSteps = localSteps[language] || localSteps.es

  const titles: Record<string, { main: string, sub: string }> = {
    es: {
      main: "Cómo funciona",
      sub: "Tres pasos simples para transformar tu contenido en vídeos profesionales"
    },
    en: {
      main: "How it works",
      sub: "Three simple steps to transform your content into professional videos"
    },
    fr: {
      main: "Comment ça marche",
      sub: "Trois étapes simples pour transformer votre contenu en vidéos professionnelles"
    },
    de: {
      main: "Wie es funktioniert",
      sub: "Drei einfache Schritte, um Ihren Inhalt in professionelle Videos zu verwandeln"
    },
    pt: {
      main: "Como funciona",
      sub: "Três passos simples para transformar seu conteúdo em vídeos profissionais"
    }
  }

  const currentTitle = titles[language] || titles.es
  return (
    <section id="como-funciona" className="py-24 bg-muted/30">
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

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {currentSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="relative h-full border-border hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="mb-6 relative">
                    <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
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
