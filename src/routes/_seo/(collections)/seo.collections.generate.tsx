import { Generator } from "../../../collections/generate/components";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_seo/(collections)/seo/collections/generate"
)({
  component: Generator,
});
