import type {
  AnalyticsView,
  QueryAnalysis,
  SEOOverview,
  TrendData,
  PagePerformance,
  AnalyticsFilters,
} from "../types/analytics";
import { API_CONFIG, buildApiUrl } from "../config/api";

// Servicio para integración con el backend de analytics
export class AnalyticsService {
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || API_CONFIG.analytics.baseUrl;
  }

  // Obtener datos generales de analíticas
  async getOverviewData(dateRange: string = "30"): Promise<SEOOverview> {
    try {
      const url = buildApiUrl(
        `${this.baseUrl}${API_CONFIG.analytics.endpoints.overview}`,
        {
          dateRange,
        }
      );

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.overview;
    } catch (error) {
      console.error("Error fetching overview data:", error);
      throw error;
    }
  }

  // Obtener datos de tendencias
  async getTrendData(dateRange: string = "30"): Promise<TrendData[]> {
    try {
      const url = buildApiUrl(
        `${this.baseUrl}${API_CONFIG.analytics.endpoints.trends}`,
        {
          dateRange,
        }
      );

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.trends;
    } catch (error) {
      console.error("Error fetching trend data:", error);
      throw error;
    }
  }

  // Obtener páginas con mejor rendimiento
  async getTopPages(
    dateRange: string = "30",
    pageType?: string,
    sortBy: string = "clicks",
    sortOrder: string = "desc"
  ): Promise<PagePerformance[]> {
    try {
      const params: Record<string, string> = {
        dateRange,
        sortBy,
        sortOrder,
      };

      if (pageType) {
        params.pageType = pageType;
      }

      const url = buildApiUrl(
        `${this.baseUrl}${API_CONFIG.analytics.endpoints.pages}`,
        params
      );

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.pages;
    } catch (error) {
      console.error("Error fetching top pages:", error);
      throw error;
    }
  }

  // Obtener análisis de consultas
  async getTopQueries(
    dateRange: string = "30",
    pageType?: string
  ): Promise<QueryAnalysis[]> {
    try {
      const params: Record<string, string> = { dateRange };

      if (pageType) {
        params.pageType = pageType;
      }

      const url = buildApiUrl(
        `${this.baseUrl}${API_CONFIG.analytics.endpoints.queries}`,
        params
      );

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.queries;
    } catch (error) {
      console.error("Error fetching top queries:", error);
      throw error;
    }
  }

  // Obtener datos completos de analíticas
  async getAnalyticsData(
    view: "overview" | "content" | "ecommerce",
    dateRange: string = "30",
    filters?: Partial<AnalyticsFilters>
  ): Promise<AnalyticsView> {
    try {
      const [overview, trends, topPages, topQueries] = await Promise.all([
        this.getOverviewData(dateRange),
        this.getTrendData(dateRange),
        this.getTopPages(
          dateRange,
          filters?.pageType,
          filters?.sortBy || "clicks",
          filters?.sortOrder || "desc"
        ),
        this.getTopQueries(dateRange, filters?.pageType),
      ]);

      return {
        view,
        overviewData: {
          overview,
          trends,
          topPages,
          topQueries,
        },
      };
    } catch (error) {
      console.error("Error fetching analytics data:", error);
      throw error;
    }
  }

  // Método para obtener datos con filtros completos
  async getAnalyticsWithFilters(
    filters: AnalyticsFilters
  ): Promise<AnalyticsView> {
    try {
      const params: Record<string, string> = {
        dateRange: filters.dateRange,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      };

      if (filters.pageType) {
        params.pageType = filters.pageType;
      }

      const url = buildApiUrl(
        `${this.baseUrl}${API_CONFIG.analytics.endpoints.overview}`,
        params
      );

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      return {
        view: "overview",
        overviewData: data,
      };
    } catch (error) {
      console.error("Error fetching analytics with filters:", error);
      throw error;
    }
  }

  // Métodos para integración futura con Google Search Console API
  async connectGSC(credentials: any): Promise<boolean> {
    try {
      // Implementar conexión con GSC API
      console.log("Connecting to Google Search Console...", credentials);
      return true;
    } catch (error) {
      console.error("Error connecting to GSC:", error);
      return false;
    }
  }

  async syncGSCData(): Promise<void> {
    try {
      // Implementar sincronización de datos de GSC
      console.log("Syncing GSC data...");
    } catch (error) {
      console.error("Error syncing GSC data:", error);
      throw error;
    }
  }

  // Utilidades
  private getDateRangeStart(dateRange: string): string {
    const days = parseInt(dateRange);
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().split("T")[0];
  }
}

// Instancia singleton del servicio
export const analyticsService = new AnalyticsService();
