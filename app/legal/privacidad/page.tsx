import Link from "next/link"
import { Shield } from "lucide-react"

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <nav className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <Shield className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-white">AUro</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-white mb-8">Política de Privacidad</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <p className="text-sm text-slate-400">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Información que Recopilamos</h2>
            <p>
              En AUro, recopilamos la siguiente información cuando utilizas nuestros servicios:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Información de cuenta:</strong> Nombre, dirección de correo electrónico, nombre de empresa y logo corporativo.</li>
              <li><strong>Información de uso:</strong> Datos sobre cómo utilizas nuestra plataforma, incluyendo vídeos generados y configuraciones.</li>
              <li><strong>Información técnica:</strong> Dirección IP, tipo de navegador, sistema operativo y cookies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Cómo Utilizamos tu Información</h2>
            <p>Utilizamos la información recopilada para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Proporcionar y mantener nuestros servicios de generación de vídeos con IA</li>
              <li>Mejorar y personalizar tu experiencia en la plataforma</li>
              <li>Procesar tus pagos y gestionar tu suscripción</li>
              <li>Enviarte actualizaciones importantes sobre el servicio</li>
              <li>Cumplir con obligaciones legales y reglamentarias</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. Compartir Información</h2>
            <p>
              No vendemos tu información personal. Podemos compartir tu información únicamente con:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Proveedores de servicios:</strong> Empresas que nos ayudan a operar nuestra plataforma (hosting, procesamiento de pagos)</li>
              <li><strong>Cumplimiento legal:</strong> Cuando sea requerido por ley o para proteger nuestros derechos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">4. Seguridad de los Datos</h2>
            <p>
              Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger tu información personal contra acceso no autorizado, alteración, divulgación o destrucción. Utilizamos cifrado SSL/TLS para todas las transmisiones de datos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">5. Tus Derechos</h2>
            <p>Tienes derecho a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Acceder a tu información personal</li>
              <li>Rectificar datos incorrectos</li>
              <li>Solicitar la eliminación de tus datos</li>
              <li>Oponerte al procesamiento de tus datos</li>
              <li>Solicitar la portabilidad de tus datos</li>
              <li>Retirar tu consentimiento en cualquier momento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">6. Cookies</h2>
            <p>
              Utilizamos cookies esenciales para el funcionamiento de la plataforma y cookies analíticas para mejorar nuestros servicios. Puedes gestionar tus preferencias de cookies en cualquier momento.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">7. Retención de Datos</h2>
            <p>
              Conservamos tu información personal durante el tiempo que tu cuenta esté activa o según sea necesario para proporcionarte servicios. Podemos retener cierta información para cumplir con obligaciones legales.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">8. Cambios a esta Política</h2>
            <p>
              Podemos actualizar esta Política de Privacidad periódicamente. Te notificaremos sobre cambios significativos publicando la nueva política en esta página y actualizando la fecha de "última actualización".
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">9. Contacto</h2>
            <p>
              Si tienes preguntas sobre esta Política de Privacidad o sobre cómo manejamos tu información personal, contáctanos en:
            </p>
            <p className="mt-2">
              <strong>Email:</strong> privacidad@auro.com<br/>
              <strong>Dirección:</strong> [Tu Dirección]
            </p>
          </section>

          <div className="mt-12 pt-8 border-t border-slate-800">
            <Link href="/" className="text-blue-500 hover:text-blue-400 transition-colors">
              ← Volver a la página principal
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
