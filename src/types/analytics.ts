// Tipos para el sistema de analíticas SEO

export interface GSCClickData {
  keys: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface PagePerformance {
  id: string;
  name: string;
  url: string;
  pageType:
    | "home_post"
    | "post_category"
    | "post"
    | "business_category"
    | "product";
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
  gscData: GSCClickData[];
  trendingKeywords: number;
  lastUpdated: string;
}

export interface QueryAnalysis {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
  pageType: "content" | "ecommerce";
  intent?: "informational" | "transactional" | "navigational";
}

export interface SEOOverview {
  totalClicks: number;
  totalImpressions: number;
  averageCTR: number;
  averagePosition: number;
  period: string; // "Últimos 30 días"
  dateRange: {
    start: string;
    end: string;
  };
}

export interface TrendData {
  date: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface ContentAnalytics {
  overview: SEOOverview;
  topPages: PagePerformance[];
  topQueries: QueryAnalysis[];
  trends: TrendData[];
  performanceByType: {
    homePosts: PagePerformance[];
    categoryPosts: PagePerformance[];
    posts: PagePerformance[];
  };
}

export interface EcommerceAnalytics {
  overview: SEOOverview;
  topPages: PagePerformance[];
  topQueries: QueryAnalysis[];
  trends: TrendData[];
  performanceByType: {
    businessCategories: PagePerformance[];
    products: PagePerformance[];
  };
}

export interface AnalyticsView {
  view: "overview" | "content" | "ecommerce";
  contentData?: ContentAnalytics;
  ecommerceData?: EcommerceAnalytics;
  overviewData?: {
    overview: SEOOverview;
    trends: TrendData[];
    topPages: PagePerformance[];
    topQueries: QueryAnalysis[];
  };
}

export interface AnalyticsFilters {
  dateRange: "30" | "90" | "180";
  pageType?:
    | "home_post"
    | "post_category"
    | "post"
    | "business_category"
    | "product";
  sortBy: "clicks" | "impressions" | "ctr" | "position";
  sortOrder: "asc" | "desc";
}
