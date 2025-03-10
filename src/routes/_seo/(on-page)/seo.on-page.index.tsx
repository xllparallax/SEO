import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_seo/(on-page)/seo/on-page/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_seo/(on-page)/seo/on-onpage/"!</div>
}
