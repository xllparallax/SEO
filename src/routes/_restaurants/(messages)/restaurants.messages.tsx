import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_restaurants/(messages)/restaurants/messages',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_agents/agents/messages"!</div>
}
