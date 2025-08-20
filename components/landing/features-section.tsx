import { Shield, Search, Users, Cloud, Lock, Zap } from "lucide-react"

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article
      className={`bg-slate-800 border-slate-700 hover:border-purple-600/50 transition-colors rounded-lg p-6`}
      itemScope
      itemType="https://schema.org/Service"
      itemProp="itemListElement"
    >
      <div className="w-12 h-12 rounded-lg bg-purple-600/20 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2" itemProp="name">
        {title}
      </h3>
      <p className="text-slate-300" itemProp="description">
        {description}
      </p>
    </article>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-slate-800/50" itemScope itemType="https://schema.org/ItemList">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4" itemProp="name">
            Características Principales
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto" itemProp="description">
            Todo lo que necesitas para gestionar tus documentos de forma segura y eficiente
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Shield className="w-6 h-6 text-purple-400" aria-hidden="true" />}
            title="Seguridad Avanzada"
            description="Encriptación de extremo a extremo y autenticación de dos factores para máxima seguridad."
          />
          
          <FeatureCard
            icon={<Search className="w-6 h-6 text-blue-400" aria-hidden="true" />}
            title="Búsqueda Inteligente"
            description="Encuentra cualquier documento al instante con nuestra búsqueda avanzada por contenido."
          />
          
          <FeatureCard
            icon={<Users className="w-6 h-6 text-green-400" aria-hidden="true" />}
            title="Colaboración"
            description="Comparte y colabora en documentos con tu equipo de forma segura y controlada."
          />
          
          <FeatureCard
            icon={<Cloud className="w-6 h-6 text-yellow-400" aria-hidden="true" />}
            title="Acceso Universal"
            description="Accede a tus documentos desde cualquier dispositivo, en cualquier momento y lugar."
          />
          
          <FeatureCard
            icon={<Lock className="w-6 h-6 text-red-400" aria-hidden="true" />}
            title="Control de Versiones"
            description="Mantén un historial completo de cambios y restaura versiones anteriores fácilmente."
          />
          
          <FeatureCard
            icon={<Zap className="w-6 h-6 text-indigo-400" aria-hidden="true" />}
            title="Automatización"
            description="Automatiza tareas repetitivas y organiza documentos con reglas inteligentes."
          />
        </div>
      </div>
    </section>
  )
}
