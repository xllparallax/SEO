import { createFileRoute } from '@tanstack/react-router'
import { Generator } from '../../../../collections/generate/components'

export const Route = createFileRoute(
  '/_authenticated/(seo)/collections/generate',
)({
  component: Generator,
})
