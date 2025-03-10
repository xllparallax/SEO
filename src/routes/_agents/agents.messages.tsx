import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_agents/agents/messages')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_agents/agents/messages"!</div>
}
