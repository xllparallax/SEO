import { createFileRoute, Navigate } from '@tanstack/react-router'

// Ruta de índice que redirige al dashboard
export const Route = createFileRoute('/_agents/agents/')({
  component: IndexRouteComponent,
})

function IndexRouteComponent() {
  return <Navigate to="/agents/dashboard" />
}
