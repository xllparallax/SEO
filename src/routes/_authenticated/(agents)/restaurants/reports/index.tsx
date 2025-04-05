import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/reports/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_agents/agents/reports"!</div>
}
