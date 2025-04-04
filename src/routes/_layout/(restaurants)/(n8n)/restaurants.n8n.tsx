import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_layout/(restaurants)/(n8n)/restaurants/n8n',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_layout/(restaurants)/(n8n)/restaurants/n8n"!</div>
}
