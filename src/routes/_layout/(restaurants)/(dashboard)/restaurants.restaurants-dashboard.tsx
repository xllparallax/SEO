import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_layout/(restaurants)/(dashboard)/restaurants/restaurants-dashboard',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello
      "/_layout/(restaurants)/(dashboard)/restaurants/restaurants-dashboard"!
    </div>
  )
}
