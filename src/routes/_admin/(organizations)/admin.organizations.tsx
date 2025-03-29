import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_admin/(organizations)/admin/organizations',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_admin/(organizations)/admin/organizations"!</div>
}
