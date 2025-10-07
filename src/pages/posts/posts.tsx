import { useState, useEffect, useMemo } from "react";
import { FileText, Home, Eye, MousePointer, Target, Award } from "lucide-react";
import SEOMetricsCard from "../../components/analytics/SEOMetricsCard";
import TrendChart from "../../components/analytics/TrendChart";
import HomePostCard from "../../components/HomePostCard";
import PostCard from "../../components/PostCard";

interface HomePost {
  id: string;
  name: string;
  title: string;
  description: string;
  slug: string;
  status: "draft" | "published";
  keywordId: string;
  keywordText: string;
  metrics: {
    totalClicks: number;
    totalImpressions: number;
    averageCtr: number;
    averagePosition: number;
  };
  updatedAt: string;
}

interface Post {
  id: string;
  name: string;
  title: string;
  description: string;
  slug: string;
  status: "draft" | "published";
  categoryId?: string;
  categoryName?: string;
  homePostId?: string;
  homePostName?: string;
  metrics: {
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  };
  updatedAt: string;
}

export default function Posts() {
  const [homePosts, setHomePosts] = useState<HomePost[]>([]);
  const [topPosts, setTopPosts] = useState<Post[]>([]);
  const [trendData, setTrendData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data basado en el schema
  const mockHomePosts: HomePost[] = [
    {
      id: "home-001",
      name: "Mundo de Recetas",
      title: "Mundo de Recetas - Tu Guía Culinaria",
      description:
        "Descubre las mejores recetas saludables y deliciosas para toda la familia",
      slug: "mundo-recetas",
      status: "published",
      keywordId: "keyword-recetas-001",
      keywordText: "recetas saludables",
      metrics: {
        totalClicks: 1247,
        totalImpressions: 15420,
        averageCtr: 8.1,
        averagePosition: 12.3,
      },
      updatedAt: "2024-01-20T10:30:00Z",
    },
    {
      id: "home-002",
      name: "Moda Sostenible",
      title: "Moda Sostenible - Estilo Consciente",
      description: "Explora las últimas tendencias en moda sostenible y ética",
      slug: "moda-sostenible",
      status: "published",
      keywordId: "keyword-moda-001",
      keywordText: "moda sostenible",
      metrics: {
        totalClicks: 892,
        totalImpressions: 12300,
        averageCtr: 7.2,
        averagePosition: 15.8,
      },
      updatedAt: "2024-01-18T14:15:00Z",
    },
    {
      id: "home-003",
      name: "Tecnología Innovación",
      title: "Tecnología e Innovación",
      description: "Las últimas novedades en tecnología e innovación digital",
      slug: "tecnologia-innovacion",
      status: "draft",
      keywordId: "keyword-tecnologia-001",
      keywordText: "tecnología innovación",
      metrics: {
        totalClicks: 0,
        totalImpressions: 0,
        averageCtr: 0,
        averagePosition: 0,
      },
      updatedAt: "2024-01-15T09:45:00Z",
    },
  ];

  const mockTopPosts: Post[] = [
    {
      id: "post-001",
      name: "Desayunos Saludables",
      title: "10 Desayunos Saludables para Empezar el Día",
      description:
        "Ideas nutritivas y deliciosas para comenzar tu mañana con energía",
      slug: "desayunos-saludables",
      status: "published",
      categoryId: "cat-desayunos-001",
      categoryName: "Desayunos",
      homePostId: "home-001",
      homePostName: "Mundo de Recetas",
      metrics: {
        clicks: 456,
        impressions: 3200,
        ctr: 14.3,
        position: 8.2,
      },
      updatedAt: "2024-01-19T11:20:00Z",
    },
    {
      id: "post-002",
      name: "Smoothie Verde",
      title: "Smoothie Verde: La Bebida Perfecta",
      description:
        "Aprende a preparar el smoothie verde más nutritivo y delicioso",
      slug: "smoothie-verde",
      status: "published",
      categoryId: "cat-bebidas-001",
      categoryName: "Bebidas",
      homePostId: "home-001",
      homePostName: "Mundo de Recetas",
      metrics: {
        clicks: 234,
        impressions: 1800,
        ctr: 13.0,
        position: 9.5,
      },
      updatedAt: "2024-01-17T16:30:00Z",
    },
    {
      id: "post-003",
      name: "Pasta Italiana",
      title: "Pasta Italiana Auténtica",
      description: "Recetas tradicionales de pasta italiana para impresionar",
      slug: "pasta-italiana",
      status: "published",
      categoryId: "cat-pasta-001",
      categoryName: "Pasta",
      homePostId: "home-001",
      homePostName: "Mundo de Recetas",
      metrics: {
        clicks: 189,
        impressions: 2100,
        ctr: 9.0,
        position: 11.2,
      },
      updatedAt: "2024-01-16T13:45:00Z",
    },
  ];

  // Mock data para gráfica de tendencias (basado en analytics_history)
  const mockTrendData = [
    { date: "2024-01-01", clicks: 45, impressions: 320 },
    { date: "2024-01-02", clicks: 52, impressions: 380 },
    { date: "2024-01-03", clicks: 38, impressions: 290 },
    { date: "2024-01-04", clicks: 67, impressions: 450 },
    { date: "2024-01-05", clicks: 73, impressions: 520 },
    { date: "2024-01-06", clicks: 89, impressions: 680 },
    { date: "2024-01-07", clicks: 95, impressions: 720 },
    { date: "2024-01-08", clicks: 82, impressions: 610 },
    { date: "2024-01-09", clicks: 76, impressions: 580 },
    { date: "2024-01-10", clicks: 91, impressions: 690 },
    { date: "2024-01-11", clicks: 105, impressions: 780 },
    { date: "2024-01-12", clicks: 98, impressions: 740 },
    { date: "2024-01-13", clicks: 87, impressions: 650 },
    { date: "2024-01-14", clicks: 112, impressions: 820 },
    { date: "2024-01-15", clicks: 125, impressions: 950 },
    { date: "2024-01-16", clicks: 118, impressions: 890 },
    { date: "2024-01-17", clicks: 134, impressions: 1020 },
    { date: "2024-01-18", clicks: 142, impressions: 1080 },
    { date: "2024-01-19", clicks: 156, impressions: 1180 },
    { date: "2024-01-20", clicks: 168, impressions: 1250 },
  ];

  useEffect(() => {
    // Simular carga de datos
    const loadData = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setHomePosts(mockHomePosts);
      setTopPosts(mockTopPosts);
      setTrendData(mockTrendData);
      setLoading(false);
    };

    loadData();
  }, []);

  // Calcular métricas totales
  const totalMetrics = useMemo(() => {
    const homePostsClicks = homePosts.reduce(
      (sum, post) => sum + post.metrics.totalClicks,
      0
    );
    const homePostsImpressions = homePosts.reduce(
      (sum, post) => sum + post.metrics.totalImpressions,
      0
    );
    const topPostsClicks = topPosts.reduce(
      (sum, post) => sum + post.metrics.clicks,
      0
    );
    const topPostsImpressions = topPosts.reduce(
      (sum, post) => sum + post.metrics.impressions,
      0
    );

    const totalClicks = homePostsClicks + topPostsClicks;
    const totalImpressions = homePostsImpressions + topPostsImpressions;

    const homePostsCtr = homePosts.reduce(
      (sum, post) => sum + post.metrics.averageCtr,
      0
    );
    const topPostsCtr = topPosts.reduce(
      (sum, post) => sum + post.metrics.ctr,
      0
    );
    const averageCtr =
      homePosts.length + topPosts.length > 0
        ? (homePostsCtr + topPostsCtr) / (homePosts.length + topPosts.length)
        : 0;

    const totalPosts = homePosts.length + topPosts.length;

    return {
      totalClicks,
      totalImpressions,
      averageCtr,
      totalPosts,
    };
  }, [homePosts, topPosts]);

  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-full space-y-6">
      {/* Métricas totales - Estilo Analytics */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Resumen Ejecutivo
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Métricas consolidadas de todos los sitios web y contenido
              publicado
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SEOMetricsCard
            icon={<MousePointer className="h-8 w-8" />}
            title="Clics Totales"
            value={formatNumber(totalMetrics.totalClicks)}
            subtitle="Interacciones del usuario"
            color="green"
          />
          <SEOMetricsCard
            icon={<Eye className="h-8 w-8" />}
            title="Impresiones Totales"
            value={formatNumber(totalMetrics.totalImpressions)}
            subtitle="Visibilidad en búsquedas"
            color="blue"
          />
          <SEOMetricsCard
            icon={<Target className="h-8 w-8" />}
            title="CTR Promedio"
            value={`${totalMetrics.averageCtr.toFixed(1)}%`}
            subtitle="Tasa de conversión"
            color="purple"
          />
          <SEOMetricsCard
            icon={<Award className="h-8 w-8" />}
            title="Contenido Total"
            value={totalMetrics.totalPosts.toString()}
            subtitle="Sitios web + artículos"
            color="yellow"
          />
        </div>
      </section>

      {/* Análisis de Tendencias */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Análisis de Tendencias
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Evolución del rendimiento de clics e impresiones durante los últimos
            días
          </p>
        </div>
        <TrendChart
          data={trendData}
          title="Gráfico de Tendencia"
          subtitle="Evolución de clics e impresiones en el tiempo"
          loading={loading}
        />
      </section>

      {/* Home Posts */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Sitios Web Principales
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Páginas principales de tus sitios web con métricas de rendimiento
              SEO
            </p>
          </div>
        </div>

        {homePosts.length === 0 ? (
          <div className="text-center py-12">
            <Home className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay sitios web creados
            </h3>
            <p className="text-gray-500">
              Crea tu primer sitio web para comenzar a generar contenido y medir
              su rendimiento SEO.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {homePosts.map((homePost) => (
              <HomePostCard key={homePost.id} homePost={homePost} />
            ))}
          </div>
        )}
      </section>

      {topPosts.length > 0 && (
        <section className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Artículos Destacados
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Posts con mejor rendimiento SEO y mayor engagement
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topPosts.map((post) => (
              <PostCard
                key={post.id}
                page={{
                  id: post.id,
                  name: post.name,
                  type: "post",
                  description: post.description,
                  icon: <FileText className="h-4 w-4" />,
                  route: `/posts/${post.slug}`,
                  keywordText: post.categoryName,
                  kpis: {
                    views: post.metrics.impressions,
                    clicks: post.metrics.clicks,
                    ctr: post.metrics.ctr,
                    trend: "up",
                  },
                }}
                navigationParams={{
                  from: "posts",
                }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
