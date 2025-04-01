import { createFileRoute } from "@tanstack/react-router";
import { Generator } from "../../../collections/generate/components";

export const Route = createFileRoute(
  "/_layout/(collections)/collections/generate"
)({
  component: Generator,
});
