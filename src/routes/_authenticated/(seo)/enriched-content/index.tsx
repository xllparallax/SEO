import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/(seo)/enriched-content/')(
  {
    component: RouteComponent,
  },
)

function RouteComponent() {
  return <div>Hello "/_seo/(enriched-content)/seo/enriched-content"!</div>
}
