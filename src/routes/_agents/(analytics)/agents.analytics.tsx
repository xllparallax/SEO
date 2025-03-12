import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_agents/(analytics)/agents/analytics')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_agents/agents/analitycs"!</div>
}
