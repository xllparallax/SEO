import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Layout from "./components/Layout";

import ComponentEditor from "./pages/ComponentEditor";
import OrganizationPages from "./pages/OrganizationPages";
import TemplateAssignment from "./pages/TemplateAssignment";
import Dashboard from "./pages/Dashboard";
import ClientTemplateEditor from "./pages/ClientTemplateEditor";
import ClientTemplateSelector from "./pages/ClientTemplateSelector";
import ClientTemplatePreview from "./pages/ClientTemplatePreview";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/organization/:orgId/pages"
              element={<OrganizationPages />}
            />
            <Route
              path="/organization/:orgId/pages/:pageType"
              element={<TemplateAssignment />}
            />
            <Route
              path="/organization/:orgId/template/:templateId/edit"
              element={<ComponentEditor />}
            />
            <Route
              path="/organizations/:orgId/templates"
              element={<ClientTemplateSelector />}
            />
            <Route
              path="/organizations/:orgId/pages/:pageId/edit"
              element={<ClientTemplateEditor />}
            />
            <Route
              path="/organizations/:orgId/pages/:pageId/preview"
              element={<ClientTemplatePreview />}
            />
          </Routes>
        </Layout>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
