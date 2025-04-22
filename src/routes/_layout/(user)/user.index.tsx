import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout/(user)/user/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_layout/(user)/user/"!</div>
}
