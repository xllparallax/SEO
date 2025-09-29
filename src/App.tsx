import { BrowserRouter, Route, Routes } from "react-router-dom";
import TemplateEditor from "./pages/TemplateEditor";
import ContentEditor from "./pages/ContentEditor";
import ContentList from "./pages/ContentList";
import CategoryManager from "./pages/CategoryManager";
import SiteSimulation from "./pages/SiteSimulation";

import Layout from "./components/Layout";
import Templates from "./pages/Templates";
import Template from "./pages/Template";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/templates" element={<Templates />} />
          <Route path="/template/editor" element={<Template />} />
          <Route path="/template/editor/create" element={<TemplateEditor />} />

          {/* Content Management Routes */}
          <Route path="/content" element={<ContentList />} />
          <Route path="/category/:categoryId" element={<CategoryManager />} />
          <Route path="/content/products/:id" element={<ContentEditor />} />
          <Route path="/content/categories/:id" element={<ContentEditor />} />
          <Route path="/content/posts/:id" element={<ContentEditor />} />
          <Route
            path="/content/business-categories/:id"
            element={<ContentEditor />}
          />
          <Route path="/content/home" element={<ContentEditor />} />
          <Route path="/content/categoria-posts" element={<ContentEditor />} />

          {/* Categorías de Posts Routes */}
          <Route path="/content/recetas-home" element={<ContentEditor />} />
          <Route
            path="/content/recetas-saludables"
            element={<ContentEditor />}
          />
          <Route
            path="/content/recetas-desayunos"
            element={<ContentEditor />}
          />
          <Route
            path="/content/recetas-platos-fuertes"
            element={<ContentEditor />}
          />
          <Route path="/content/recetas-bebidas" element={<ContentEditor />} />

          {/* Posts Individuales Routes */}
          <Route
            path="/content/post-pasta-carbonara"
            element={<ContentEditor />}
          />
          <Route
            path="/content/post-smoothie-verde"
            element={<ContentEditor />}
          />
          <Route
            path="/content/post-pancakes-americanos"
            element={<ContentEditor />}
          />

          {/* Productos Routes */}
          <Route
            path="/content/producto-licuadora-vitamix"
            element={<ContentEditor />}
          />
          <Route
            path="/content/producto-sarten-antiadherente"
            element={<ContentEditor />}
          />

          {/* Categorías de Negocio Routes */}
          <Route
            path="/content/categoria-electrodomesticos"
            element={<ContentEditor />}
          />
          <Route
            path="/content/categoria-utensilios-cocina"
            element={<ContentEditor />}
          />
          <Route
            path="/content/categoria-ingredientes-premium"
            element={<ContentEditor />}
          />

          {/* Site Simulation Routes */}
          <Route path="/simulation/:pageId" element={<SiteSimulation />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
