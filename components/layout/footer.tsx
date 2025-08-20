import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer
      className="bg-slate-800 border-t border-slate-700 py-12"
      role="contentinfo"
      itemScope
      itemType="https://schema.org/Organization"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
               <Image
                            src="logo.svg"
                            alt="Logo DocVault"
                            width={60}
                            height={60}
                          />
              </div>
              <span className="text-xl font-bold text-white" itemProp="name">
                DocVault
              </span>
            </div>
            <p className="text-slate-400" itemProp="description">
              La solución más segura para gestionar tus documentos importantes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Producto</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="#features" className="hover:text-white transition-colors">
                  Características
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="hover:text-white transition-colors">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-white transition-colors">
                  Seguridad
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Soporte</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/help" className="hover:text-white transition-colors">
                  Ayuda
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-white transition-colors">
                  Documentación
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Empresa</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Acerca de
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; 2024 DocVault. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
