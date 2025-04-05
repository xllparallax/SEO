import { Star, CheckCircle, Award, Sparkles } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { authClient } from '../../../../lib/auth-client'

export const Route = createFileRoute('/_authenticated/(root)/')({
  component: App,
})

function App() {
  const { data: user } = authClient.useSession()

  return (
    <div className="p-4">
      <div className="relative bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 rounded-2xl p-8 mb-10 text-white overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-5 right-5 w-20 h-20 bg-white opacity-10 rounded-full"></div>
          <div className="absolute top-20 right-40 w-12 h-12 bg-white opacity-10 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 bg-white opacity-10 rounded-full"></div>
          <div className="absolute bottom-15 left-20 w-24 h-24 bg-white opacity-5 rounded-full"></div>

          <div className="absolute right-24 top-14 animate-pulse">
            <Star size={18} className="text-white opacity-30" />
          </div>
          <div
            className="absolute right-48 bottom-6 animate-pulse"
            style={{ animationDelay: '1s' }}
          >
            <CheckCircle size={16} className="text-white opacity-30" />
          </div>
          <div
            className="absolute left-24 top-10 animate-pulse"
            style={{ animationDelay: '1.5s' }}
          >
            <Award size={14} className="text-white opacity-30" />
          </div>
        </div>

        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-3 flex items-center">
            ¡Hola, {user?.user.name}!
            <span className="ml-2 transform group-hover:rotate-12 transition-transform duration-300">
              👋
            </span>
          </h1>
          <p className="opacity-90 text-lg max-w-2xl">
            Explora nuestros servicios de automatización con IA. Elige uno para
            comenzar:
          </p>
        </div>

        <div className="absolute right-8 bottom-8 opacity-70">
          <Sparkles size={80} className="text-white opacity-30" />
        </div>
      </div>
    </div>
  )
}
