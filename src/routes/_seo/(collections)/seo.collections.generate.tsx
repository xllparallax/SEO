import { createFileRoute } from "@tanstack/react-router";
import { Generator } from "../../../components/collections/generator";

{
  /* <CategoryTree
  categories={mockCategories}
  // categories={mockCategories}
  selectedCategories={selectedCategories}
  onSelectCategory={handleSelectCategory}
/>; */
}

export const Route = createFileRoute(
  "/_seo/(collections)/seo/collections/generate"
)({
  component: Generator,
});
