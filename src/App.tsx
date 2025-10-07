import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import Analytics from "./pages/analytics";
import Posts from "./pages/posts";
import PostEditor from "./pages/posts/editor";
import Categories from "./pages/ecommerce/categories";
import Products from "./pages/ecommerce/products";
import CategoryEditor from "./pages/ecommerce/category-editor";
import ProductEditor from "./pages/ecommerce/product-editor";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Analytics />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/edit/:id" element={<PostEditor />} />
          <Route path="/categorias" element={<Categories />} />
          <Route path="/categorias/edit/:id" element={<CategoryEditor />} />
          <Route path="/productos" element={<Products />} />
          <Route path="/productos/edit/:id" element={<ProductEditor />} />
          <Route
            path="/configuracion"
            element={<div className="p-6">Configuración - En desarrollo</div>}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
