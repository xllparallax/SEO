import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_agents/(reports)/agents/reports')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_agents/agents/reports"!</div>
}
