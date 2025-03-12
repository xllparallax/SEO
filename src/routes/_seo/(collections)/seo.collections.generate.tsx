import { createFileRoute } from "@tanstack/react-router";
import { Generator } from "../../../components/collections/generator";

export const Route = createFileRoute(
  "/_seo/(collections)/seo/collections/generate"
)({
  component: Generator,
});
