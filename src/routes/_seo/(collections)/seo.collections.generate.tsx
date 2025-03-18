import { Generator } from "../../../components/collections/generator";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_seo/(collections)/seo/collections/generate"
)({
  component: Generator,
});
