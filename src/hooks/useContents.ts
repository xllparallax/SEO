import { useState, useEffect } from "react";

export const useContents = () => {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carga de datos
    const loadContents = async () => {
      setLoading(true);
      // Aquí iría la llamada a la API
      setTimeout(() => {
        setContents([
          {
            id: "content_1",
            name: "iPhone 15 Pro - Página de Producto",
            type: "product_page",
            status: "published",
            createdAt: "2024-01-15",
            updatedAt: "2024-01-20",
            author: "Juan Pérez",
            views: 1250,
          },
          // ... más contenidos
        ]);
        setLoading(false);
      }, 1000);
    };

    loadContents();
  }, []);

  const createContent = async (contentData: any) => {
    // Lógica para crear contenido
    console.log("Creando contenido:", contentData);
  };

  const updateContent = async (id: string, contentData: any) => {
    // Lógica para actualizar contenido
    console.log("Actualizando contenido:", id, contentData);
  };

  const deleteContent = async (id: string) => {
    // Lógica para eliminar contenido
    console.log("Eliminando contenido:", id);
  };

  return {
    contents,
    loading,
    createContent,
    updateContent,
    deleteContent,
  };
};
