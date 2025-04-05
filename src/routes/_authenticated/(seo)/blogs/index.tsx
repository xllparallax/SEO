import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/(seo)/blogs/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_seo/(blogs)/seo/blogs"!</div>
}
