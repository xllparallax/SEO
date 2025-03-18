import { createFileRoute } from "@tanstack/react-router";
import { SellerAnalysis } from "../../../components/pricing";

export const Route = createFileRoute("/_pricing/(sellers)/pricing/sellers")({
  component: SellerAnalysis,
});
