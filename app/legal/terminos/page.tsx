import Link from "next/link"
import { Shield } from "lucide-react"

export default function TerminosPage() {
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
        <h1 className="text-4xl font-bold text-white mb-8">Términos y Condiciones de Uso</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <p className="text-sm text-slate-400">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Aceptación de los Términos</h2>
            <p>
              Al acceder y utilizar AUro, aceptas estar sujeto a estos Términos y Condiciones de Uso y a todas las leyes y regulaciones aplicables. Si no estás de acuerdo con alguno de estos términos, no utilices nuestros servicios.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Descripción del Servicio</h2>
            <p>
              AUro es una plataforma de generación de vídeos corporativos utilizando inteligencia artificial. Proporcionamos herramientas para crear contenido audiovisual profesional de forma automatizada.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. Registro y Cuenta de Usuario</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Debes proporcionar información precisa y completa durante el registro</li>
              <li>Eres responsable de mantener la confidencialidad de tu contraseña</li>
              <li>Debes notificarnos inmediatamente sobre cualquier uso no autorizado de tu cuenta</li>
              <li>No puedes transferir tu cuenta a otra persona sin nuestro consentimiento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">4. Uso Aceptable</h2>
            <p>Al utilizar AUro, te comprometes a NO:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Crear contenido ilegal, ofensivo, difamatorio o que infrinja derechos de terceros</li>
              <li>Utilizar el servicio para distribuir spam o malware</li>
              <li>Intentar acceder a sistemas o datos no autorizados</li>
              <li>Realizar ingeniería inversa de nuestra tecnología</li>
              <li>Revender o redistribuir el servicio sin autorización</li>
              <li>Utilizar el servicio de manera que pueda dañar, deshabilitar o sobrecargar nuestros sistemas</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">5. Propiedad Intelectual</h2>
            <p>
              <strong>Tu Contenido:</strong> Conservas todos los derechos sobre el contenido que creas usando AUro. Nos otorgas una licencia para procesar y almacenar tu contenido solo para proporcionar el servicio.
            </p>
            <p className="mt-4">
              <strong>Nuestro Contenido:</strong> AUro, su tecnología, diseño y todos los materiales relacionados son propiedad de AUro y están protegidos por leyes de propiedad intelectual.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">6. Planes y Pagos</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Los planes se facturan de forma mensual o anual según tu elección</li>
              <li>Los pagos no son reembolsables excepto donde la ley lo requiera</li>
              <li>Los precios pueden cambiar con previo aviso de 30 días</li>
              <li>El incumplimiento de pago puede resultar en la suspensión del servicio</li>
              <li>Puedes cancelar tu suscripción en cualquier momento desde tu panel de control</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">7. Disponibilidad del Servicio</h2>
            <p>
              Nos esforzamos por mantener AUro disponible 24/7, pero no garantizamos un tiempo de actividad del 100%. Podemos realizar mantenimientos programados que se comunicarán con antelación cuando sea posible.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">8. Limitación de Responsabilidad</h2>
            <p>
              AUro se proporciona "tal cual". No garantizamos que el servicio sea ininterrumpido, seguro o libre de errores. No somos responsables de:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Pérdidas de beneficios o ingresos</li>
              <li>Pérdida de datos</li>
              <li>Daños indirectos o consecuentes</li>
              <li>Contenido generado utilizando nuestro servicio</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">9. Indemnización</h2>
            <p>
              Aceptas indemnizar y mantener indemne a AUro de cualquier reclamo, daño, obligación, pérdida, responsabilidad, costo o deuda que surja de tu uso del servicio o violación de estos términos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">10. Terminación</h2>
            <p>
              Podemos suspender o terminar tu acceso a AUro inmediatamente, sin previo aviso, si incumples estos términos. Al terminar, tu derecho a usar el servicio cesará inmediatamente.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">11. Modificaciones</h2>
            <p>
              Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios significativos se notificarán por correo electrónico o mediante un aviso en la plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">12. Ley Aplicable</h2>
            <p>
              Estos términos se rigen por las leyes de España. Cualquier disputa se resolverá en los tribunales de [Tu Jurisdicción].
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">13. Contacto</h2>
            <p>
              Para preguntas sobre estos Términos y Condiciones, contáctanos en:
            </p>
            <p className="mt-2">
              <strong>Email:</strong> legal@auro.com<br/>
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
