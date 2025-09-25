import { useState, useEffect } from "react";

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  components: any[];
  createdAt: string;
  updatedAt: string;
  usage: number;
  conversionRate: string;
  status: "active" | "draft";
  isStarred: boolean;
  hasAI: boolean;
}

export const useTemplates = () => {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simular carga de datos
    const loadTemplates = async () => {
      try {
        setLoading(true);
        // Aquí se haría la llamada a la API real
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockTemplates = [
          {
            id: "1",
            name: "Página de Producto E-commerce",
            description: "Plantilla optimizada para conversión con componentes dinámicos de IA",
            category: "product",
            components: [],
            createdAt: "2024-01-15",
            updatedAt: "2024-01-20",
            usage: 45,
            conversionRate: "23.4%",
            status: "active" as const,
            isStarred: true,
            hasAI: true,
          },
          // ... más plantillas mock
        ];
        
        setTemplates(mockTemplates);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadTemplates();
  }, []);

  const createTemplate = async (templateData: Omit<Template, "id" | "createdAt" | "updatedAt" | "usage">) => {
    try {
      const newTemplate: Template = {
        ...templateData,
        id: `template_${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        usage: 0,
      };

      setTemplates(prev => [...prev, newTemplate]);
      return newTemplate;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const updateTemplate = async (id: string, updates: Partial<Template>) => {
    try {
      setTemplates(prev => 
        prev.map(template => 
          template.id === id 
            ? { ...template, ...updates, updatedAt: new Date().toISOString() }
            : template
        )
      );
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const deleteTemplate = async (id: string) => {
    try {
      setTemplates(prev => prev.filter(template => template.id !== id));
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const duplicateTemplate = async (id: string) => {
    try {
      const originalTemplate = templates.find(t => t.id === id);
      if (!originalTemplate) throw new Error("Plantilla no encontrada");

      const duplicatedTemplate: Template = {
        ...originalTemplate,
        id: `template_${Date.now()}`,
        name: `${originalTemplate.name} (Copia)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        usage: 0,
      };

      setTemplates(prev => [...prev, duplicatedTemplate]);
      return duplicatedTemplate;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  return {
    templates,
    loading,
    error,
    createTemplate,
    updateTemplate,
    deleteTemplate,
    duplicateTemplate,
  };
};
