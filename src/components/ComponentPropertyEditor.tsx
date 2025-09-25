import { useState } from "react";
import { X, Save } from "lucide-react";
import type { TemplateComponent } from "../hooks/useTemplateComponents";
import ProductListEditor from "./ProductListEditor";
import ImageEditor from "./ImageEditor";
import TextEditor from "./TextEditor";
import CTAEditor from "./CTAEditor";
import ProductEditor from "./ProductEditor";
import ImageSliderEditor from "./ImageSliderEditor";
import BannerEditor from "./BannerEditor";
import SmartRecommenderEditor from "./SmartRecommenderEditor";
import CategorySmartDisplayEditor from "./CategorySmartDisplayEditor";
// Importar otros editores específicos cuando los creemos

interface ComponentPropertyEditorProps {
  component: TemplateComponent;
  onUpdate: (componentId: string, updates: Partial<TemplateComponent>) => void;
  onClose: () => void;
}

export default function ComponentPropertyEditor({
  component,
  onUpdate,
  onClose,
}: ComponentPropertyEditorProps) {
  const [props, setProps] = useState(component.props);

  const handleSave = () => {
    onUpdate(component.id, { props });
    onClose();
  };

  const updateProps = (newProps: any) => {
    setProps(newProps);
  };

  const renderSpecificEditor = () => {
    switch (component.type) {
      case "list_products":
        return (
          <ProductListEditor
            maxItems={props.max_items || 3}
            items={props.items || []}
            onUpdate={(items) => {
              updateProps({ ...props, items });
            }}
            onClose={onClose}
          />
        );

      case "image":
        return (
          <ImageEditor
            src={props.src || ""}
            alt={props.alt || ""}
            link={props.link || ""}
            dimensions={props.dimensions || { width: 0, height: 0 }}
            onUpdate={(updates) => {
              updateProps({ ...props, ...updates });
            }}
            onClose={onClose}
          />
        );

      case "text":
        return (
          <TextEditor
            content={props.content || ""}
            type={props.type || "p"}
            onUpdate={(content, type) => {
              updateProps({ ...props, content, type });
            }}
            onClose={onClose}
          />
        );

      case "cta":
        return (
          <CTAEditor
            content={props.content || ""}
            link={props.link || ""}
            onUpdate={(content, link) => {
              updateProps({ ...props, content, link });
            }}
            onClose={onClose}
          />
        );

      case "product":
        return (
          <ProductEditor
            filter={
              props.filter || {
                category_id: "",
                product_id: "",
                best_sellers: false,
                price_range: { min: 0, max: 0 },
                brand: "",
                seller: "",
              }
            }
            onUpdate={(filter) => {
              updateProps({ ...props, filter });
            }}
            onClose={onClose}
          />
        );

      case "image_slider":
        return (
          <ImageSliderEditor
            maxItems={props.max_items || 3}
            dimensions={props.dimensions || { width: 0, height: 0 }}
            content={props.content || []}
            onUpdate={(updates) => {
              updateProps({ ...props, ...updates });
            }}
            onClose={onClose}
          />
        );

      case "banner":
        return (
          <BannerEditor
            maxItems={props.max_items || 3}
            dimensions={props.dimensions || { width: 0, height: 0 }}
            items={props.items || []}
            onUpdate={(updates) => {
              updateProps({ ...props, ...updates });
            }}
            onClose={onClose}
          />
        );

      case "smart_recommender_products":
        return (
          <SmartRecommenderEditor
            title={props.title || "You might also like..."}
            modes={props.modes || []}
            onUpdate={(updates) => {
              updateProps({ ...props, ...updates });
            }}
            onClose={onClose}
          />
        );

      case "category_smart_display":
        return (
          <CategorySmartDisplayEditor
            modes={props.modes || []}
            onUpdate={(updates) => {
              updateProps({ ...props, ...updates });
            }}
            onClose={onClose}
          />
        );

      default:
        return (
          <div className="p-6 text-center text-gray-500">
            <p>Editor no disponible para este tipo de componente</p>
            <p className="text-sm mt-2">Tipo: {component.type}</p>
          </div>
        );
    }
  };

  return renderSpecificEditor();
}
