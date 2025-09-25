import { useState, useEffect } from "react";

export const useContentTypes = () => {
  const [contentTypes, setContentTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carga de API
    const loadContentTypes = async () => {
      setLoading(true);
      // Aquí iría la llamada real a la API
      setTimeout(() => {
        setContentTypes([
          {
            id: "recipes",
            name: "Recetas",
            slug: "recetas",
            description: "Recetas de cocina",
            icon: "🍽️",
            color: "bg-orange-100 text-orange-800",
            templateId: "recipe_template",
            metadataSchema: {
              difficulty: { type: "select", options: ["easy", "medium", "hard"] },
              prepTime: { type: "number", unit: "minutos" },
            },
            isActive: true,
          },
          // ... más tipos
        ]);
        setLoading(false);
      }, 1000);
    };

    loadContentTypes();
  }, []);

  return { contentTypes, loading };
};
