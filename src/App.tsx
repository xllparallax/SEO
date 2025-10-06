import { BrowserRouter, Route, Routes } from "react-router-dom";
import TemplateEditor from "./pages/TemplateEditor";
import ContentEditor from "./pages/ContentEditor";
import ContentList from "./pages/ContentListNew";
import CategoryManager from "./pages/CategoryManager";
import CategoryView from "./pages/CategoryView";
import HomeContentView from "./pages/HomeContentView";
import CategoryContentView from "./pages/CategoryContentView";
import KeywordsPanel from "./pages/KeywordsPanel";
import KeywordDetail from "./pages/KeywordDetail";
import AssetsLibrary from "./pages/AssetsLibrary";
import KeywordDesignDemo from "./pages/KeywordDesignDemo";
import SiteSimulation from "./pages/SiteSimulation";
import Analytics from "./pages/Analytics";
import Ecommerce from "./pages/Ecommerce";
import Architecture from "./pages/Architecture";
import Events from "./pages/Events";

import Layout from "./components/Layout";
import Templates from "./pages/Templates";
import Template from "./pages/Template";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Dashboard Route */}
          <Route path="/" element={<Analytics />} />

          {/* E-commerce Route */}
          <Route path="/ecommerce" element={<Ecommerce />} />

          {/* Events Route */}
          <Route path="/events" element={<Events />} />

          {/* Template Routes */}
          <Route path="/templates" element={<Templates />} />
          <Route path="/template/editor" element={<Template />} />
          <Route path="/template/editor/create" element={<TemplateEditor />} />

          {/* Content Management Routes */}
          <Route path="/content" element={<ContentList />} />
          <Route path="/home-content/:homeId" element={<HomeContentView />} />
          <Route
            path="/category-content/:categoryId"
            element={<CategoryContentView />}
          />
          <Route path="/keywords" element={<KeywordsPanel />} />
          <Route path="/keywords/:keywordId" element={<KeywordDetail />} />
          <Route path="/assets" element={<AssetsLibrary />} />
          <Route path="/keyword-design-demo" element={<KeywordDesignDemo />} />
          <Route path="/category/:categoryId" element={<CategoryManager />} />
          <Route path="/category-view/:categoryId" element={<CategoryView />} />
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

          {/* Architecture Routes */}
          <Route path="/architecture" element={<Architecture />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
