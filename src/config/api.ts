// Configuración de la API
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  analytics: {
    baseUrl: "/analytics",
    endpoints: {
      overview: "/overview",
      trends: "/trends",
      pages: "/pages",
      queries: "/queries",
    },
  },
};

// Función helper para construir URLs
export const buildApiUrl = (
  endpoint: string,
  params?: Record<string, string>
) => {
  const url = new URL(endpoint, API_CONFIG.baseUrl);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, value);
      }
    });
  }

  return url.toString();
};
