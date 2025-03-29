import { createFileRoute } from "@tanstack/react-router";
import { Generator } from "../../components/collections/generator";

export const Route = createFileRoute("/_collections/collections/generate")({
  component: Generator,
});
