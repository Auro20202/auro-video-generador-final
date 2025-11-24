import Link from "next/link"
import { Shield } from "lucide-react"

export default function CookiesPage() {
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
        <h1 className="text-4xl font-bold text-white mb-8">Política de Cookies</h1>
        <div className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <p className="text-sm text-slate-400">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">¿Qué son las Cookies?</h2>
            <p>
              Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Se utilizan ampliamente para hacer que los sitios web funcionen de manera más eficiente y proporcionar información a los propietarios del sitio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Cómo Utilizamos las Cookies</h2>
            <p>
              AUro utiliza cookies para mejorar tu experiencia en nuestra plataforma. Las utilizamos para:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Mantener tu sesión iniciada mientras navegas por la plataforma</li>
              <li>Recordar tus preferencias y configuraciones</li>
              <li>Entender cómo utilizas nuestro servicio para mejorarlo</li>
              <li>Asegurar la seguridad de tu cuenta</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Tipos de Cookies que Utilizamos</h2>

            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white mb-3">Cookies Estrictamente Necesarias</h3>
              <p>
                Estas cookies son esenciales para que puedas navegar por el sitio web y utilizar sus funciones. Sin estas cookies, servicios como el inicio de sesión no funcionarían.
              </p>
              <div className="mt-3 p-4 bg-slate-900 rounded-lg">
                <p className="text-sm"><strong>Ejemplos:</strong></p>
                <ul className="list-disc pl-6 mt-2 text-sm">
                  <li>Cookies de sesión de autenticación</li>
                  <li>Cookies de seguridad</li>
                  <li>Cookies de preferencias del idioma</li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white mb-3">Cookies de Rendimiento</h3>
              <p>
                Estas cookies recopilan información sobre cómo los visitantes utilizan nuestro sitio web, como qué páginas visitan con más frecuencia. Estos datos nos ayudan a optimizar nuestro sitio web.
              </p>
              <div className="mt-3 p-4 bg-slate-900 rounded-lg">
                <p className="text-sm"><strong>Ejemplos:</strong></p>
                <ul className="list-disc pl-6 mt-2 text-sm">
                  <li>Google Analytics (si aplica)</li>
                  <li>Cookies de análisis de uso</li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white mb-3">Cookies Funcionales</h3>
              <p>
                Estas cookies permiten que el sitio web recuerde las elecciones que haces y proporcionen características mejoradas y más personalizadas.
              </p>
              <div className="mt-3 p-4 bg-slate-900 rounded-lg">
                <p className="text-sm"><strong>Ejemplos:</strong></p>
                <ul className="list-disc pl-6 mt-2 text-sm">
                  <li>Recordar tu nombre de usuario</li>
                  <li>Recordar configuraciones de personalización</li>
                  <li>Recordar preferencias de tema (claro/oscuro)</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Cookies de Terceros</h2>
            <p>
              Algunos de nuestros servicios pueden utilizar cookies de terceros para proporcionar funcionalidades específicas:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Supabase:</strong> Para autenticación y almacenamiento de datos</li>
              <li><strong>Procesadores de pago:</strong> Para procesar pagos de forma segura (si aplica)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Cómo Controlar las Cookies</h2>
            <p>
              Tienes el derecho de decidir si aceptas o rechazas cookies. Puedes configurar tu navegador para:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Rechazar todas las cookies</li>
              <li>Aceptar solo cookies de sitios específicos</li>
              <li>Recibir una notificación cada vez que se envíe una cookie</li>
              <li>Eliminar todas las cookies cuando cierres tu navegador</li>
            </ul>
            <p className="mt-4">
              <strong>Nota importante:</strong> Si decides bloquear o eliminar cookies, algunas funciones de AUro pueden no funcionar correctamente, y es posible que no puedas acceder a ciertas áreas del sitio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Gestión de Cookies por Navegador</h2>
            <div className="space-y-3">
              <p><strong>Google Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</p>
              <p><strong>Mozilla Firefox:</strong> Opciones → Privacidad y seguridad → Cookies y datos del sitio</p>
              <p><strong>Safari:</strong> Preferencias → Privacidad → Cookies y datos de sitios web</p>
              <p><strong>Microsoft Edge:</strong> Configuración → Cookies y permisos del sitio → Cookies</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Duración de las Cookies</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Cookies de sesión:</strong> Se eliminan automáticamente cuando cierras tu navegador</li>
              <li><strong>Cookies persistentes:</strong> Permanecen en tu dispositivo durante un período específico o hasta que las elimines manualmente</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Actualizaciones de esta Política</h2>
            <p>
              Podemos actualizar esta Política de Cookies periódicamente para reflejar cambios en las cookies que utilizamos o por otras razones operativas, legales o regulatorias.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Contacto</h2>
            <p>
              Si tienes preguntas sobre nuestra Política de Cookies, contáctanos en:
            </p>
            <p className="mt-2">
              <strong>Email:</strong> cookies@auro.com<br/>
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
