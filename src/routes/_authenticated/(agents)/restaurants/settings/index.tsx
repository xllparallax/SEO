import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/settings/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <div className="mb-6 flex flex-col items-center sm:flex-col sm:items-start">
        <h1 className="text-2xl font-semibold text-black">
          Configuración del agente
        </h1>
        <p className="text-gray-500 text-center">
          Personaliza el asistente de IA de tu restaurante
        </p>
      </div>
    </>
  )
}
