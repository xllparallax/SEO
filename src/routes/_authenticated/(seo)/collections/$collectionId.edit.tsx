import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/(seo)/collections/$collectionId/edit',
)({
  component: CollectionDetailsPage,
})

function CollectionDetailsPage() {
  return <div>hello world</div>
}
