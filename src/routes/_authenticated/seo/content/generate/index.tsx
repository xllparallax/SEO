import { ContentGeneratorPage } from "./-components/content-generator";
import { useAuth } from "../../../../../context/auth";
import { useQuery } from "@tanstack/react-query";
import { getSiteDetails } from "./-api";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/seo/content/generate/")({
  component: App,
});

function App() {
  const { data } = useAuth();

  const { data: site } = useQuery({
    queryKey: ["organization", data?.session?.activeOrganizationId],
    queryFn: async () => {
      return getSiteDetails();
    },
  });

  if (!data?.session?.activeOrganizationId) {
    return <div>Loading...</div>;
  }

  if (!site) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ContentGeneratorPage />
    </div>
  );
}
