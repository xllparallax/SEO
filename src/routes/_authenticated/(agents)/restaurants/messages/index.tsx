import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/messages/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_agents/agents/messages"!</div>
}
