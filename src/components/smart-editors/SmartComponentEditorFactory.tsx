import { type ReactNode } from "react";
import ProductGridEditor from "./ProductGridEditor";
import BannerEditor from "./BannerEditor";
import TextContentEditor from "./TextContentEditor";
import ImageGalleryEditor from "./ImageGalleryEditor";
import CategoryGridEditor from "./CategoryGridEditor";
import BlogPostsEditor from "./BlogPostsEditor";
import SocialMediaPostsEditor from "./SocialMediaPostsEditor";
import type { SmartComponentUnion } from "../../types/smart-components";

interface SmartComponentEditorFactoryProps {
  component: SmartComponentUnion;
  onUpdate: (updatedComponent: SmartComponentUnion) => void;
}

export default function SmartComponentEditorFactory({
  component,
  onUpdate,
}: SmartComponentEditorFactoryProps): ReactNode {
  switch (component.type) {
    case "product_grid":
      return <ProductGridEditor component={component} onUpdate={onUpdate} />;

    case "blog_posts":
      return <BlogPostsEditor component={component} onUpdate={onUpdate} />;

    case "social_media_posts":
      return (
        <SocialMediaPostsEditor component={component} onUpdate={onUpdate} />
      );

    case "hero_section":
      return (
        <div className="p-4 border border-gray-200 rounded-md">
          <h3 className="text-lg font-medium mb-2">Hero Section Editor</h3>
          <p className="text-gray-500">
            Editor de Hero Section - Por implementar
          </p>
        </div>
      );

    case "banner":
      return <BannerEditor component={component} onUpdate={onUpdate} />;

    case "text_content":
      return <TextContentEditor component={component} onUpdate={onUpdate} />;

    case "image_gallery":
      return <ImageGalleryEditor component={component} onUpdate={onUpdate} />;

    case "category_grid":
      return <CategoryGridEditor component={component} onUpdate={onUpdate} />;

    default:
      return (
        <div className="p-4 border border-red-200 bg-red-50 rounded-md">
          <h3 className="text-lg font-medium text-red-800 mb-2">
            Componente No Soportado
          </h3>
          <p className="text-red-600">
            Tipo de componente: {(component as any).type}
          </p>
        </div>
      );
  }
}
