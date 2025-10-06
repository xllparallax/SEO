import React, { useState, useEffect } from "react";
import { ResponsiveNetwork } from "@nivo/network";
import {
  ArrowLeft,
  Network,
  Link as LinkIcon,
  Eye,
  BarChart3,
  Search,
  FileText,
  Info,
  Zap,
  Target,
} from "lucide-react";

interface PageNode {
  id: string;
  name: string;
  type:
    | "home_post"
    | "post_category"
    | "post"
    | "business_category"
    | "product";
  url: string;
  level: number;
  inLinks: number;
  outLinks: number;
  pageRank?: number;
  color?: string;
  size?: number;
  siloLevel?: number;
  keywords?: string[];
  traffic?: number;
  brokenLinks?: number;
}

interface LinkEdge {
  source: string;
  target: string;
  weight: number;
  type: "internal" | "external" | "broken";
  color?: string;
  anchorText?: string;
  status?: "active" | "broken" | "redirect";
  traffic?: number;
}

interface InternalLinksData {
  nodes: PageNode[];
  links: LinkEdge[];
}

const Architecture: React.FC = () => {
  const [data, setData] = useState<InternalLinksData>({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState<PageNode | null>(null);
  const [filterType, setFilterType] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"analysis" | "network" | "table">(
    "analysis"
  );
  const [showBrokenLinks, setShowBrokenLinks] = useState<boolean>(true);
  const [metrics, setMetrics] = useState({
    totalPages: 0,
    totalLinks: 0,
    averagePageRank: 0,
    maxConnections: 0,
    brokenLinks: 0,
    totalTraffic: 0,
  });

  const [linkAnalysis, setLinkAnalysis] = useState({
    topIncomingLinks: [] as any[],
    orphanPages: [] as any[],
    lowOutgoingLinks: [] as any[],
  });

  const [architectureProblems, setArchitectureProblems] = useState({
    redirectChains: [] as any[],
    redirectLoops: [] as any[],
    crawlingIssues: [] as any[],
  });

  const [trafficFlow, setTrafficFlow] = useState({
    popularPaths: [] as any[],
    exitPages: [] as any[],
  });

  const [optimizationSuggestions, setOptimizationSuggestions] = useState(
    [] as any[]
  );

  useEffect(() => {
    loadInternalLinksData();
  }, []);

  const loadInternalLinksData = async () => {
    try {
      setLoading(true);

      // Mock data para visualización de enlaces internos con arquitectura híbrida
      const mockData: InternalLinksData = {
        nodes: [
          // Nivel 0 - Home
          {
            id: "home",
            name: "Página Principal",
            type: "home_post",
            url: "/",
            level: 0,
            siloLevel: 0,
            inLinks: 45,
            outLinks: 12,
            pageRank: 0.95,
            size: 25,
            color: "#3B82F6",
            keywords: ["cocina", "recetas", "electrodomésticos", "utensilios"],
            traffic: 12500,
            brokenLinks: 0,
          },

          // Nivel 1 - SILO Principal: Recetas
          {
            id: "recetas",
            name: "Recetas de Cocina",
            type: "post_category",
            url: "/recetas",
            level: 1,
            siloLevel: 1,
            inLinks: 28,
            outLinks: 15,
            pageRank: 0.78,
            size: 20,
            color: "#10B981",
            keywords: ["recetas fáciles", "cocina casera", "comida saludable"],
            traffic: 8900,
            brokenLinks: 2,
          },
          {
            id: "desayunos",
            name: "Recetas de Desayuno",
            type: "post_category",
            url: "/recetas/desayunos",
            level: 2,
            siloLevel: 2,
            inLinks: 18,
            outLinks: 8,
            pageRank: 0.72,
            size: 16,
            color: "#10B981",
            keywords: ["desayuno saludable", "pancakes", "smoothies"],
            traffic: 5600,
            brokenLinks: 1,
          },
          {
            id: "almuerzos",
            name: "Recetas de Almuerzo",
            type: "post_category",
            url: "/recetas/almuerzos",
            level: 2,
            siloLevel: 2,
            inLinks: 22,
            outLinks: 12,
            pageRank: 0.75,
            size: 17,
            color: "#10B981",
            keywords: ["almuerzo rápido", "pasta", "ensaladas"],
            traffic: 7200,
            brokenLinks: 0,
          },
          {
            id: "cenas",
            name: "Recetas de Cena",
            type: "post_category",
            url: "/recetas/cenas",
            level: 2,
            siloLevel: 2,
            inLinks: 15,
            outLinks: 6,
            pageRank: 0.68,
            size: 14,
            color: "#10B981",
            keywords: ["cena ligera", "pescado", "vegetales"],
            traffic: 4200,
            brokenLinks: 3,
          },

          // Nivel 1 - SILO Principal: Electrodomésticos
          {
            id: "electrodomesticos",
            name: "Electrodomésticos",
            type: "business_category",
            url: "/electrodomesticos",
            level: 1,
            siloLevel: 1,
            inLinks: 32,
            outLinks: 18,
            pageRank: 0.82,
            size: 22,
            color: "#8B5CF6",
            keywords: ["electrodomésticos cocina", "licuadoras", "hornos"],
            traffic: 9800,
            brokenLinks: 1,
          },
          {
            id: "pequeños",
            name: "Electrodomésticos Pequeños",
            type: "business_category",
            url: "/electrodomesticos/pequeños",
            level: 2,
            siloLevel: 2,
            inLinks: 20,
            outLinks: 10,
            pageRank: 0.71,
            size: 16,
            color: "#8B5CF6",
            keywords: ["licuadoras", "batidoras", "procesadores"],
            traffic: 6800,
            brokenLinks: 0,
          },
          {
            id: "grandes",
            name: "Electrodomésticos Grandes",
            type: "business_category",
            url: "/electrodomesticos/grandes",
            level: 2,
            siloLevel: 2,
            inLinks: 18,
            outLinks: 8,
            pageRank: 0.69,
            size: 15,
            color: "#8B5CF6",
            keywords: ["hornos", "microondas", "refrigeradores"],
            traffic: 5600,
            brokenLinks: 2,
          },

          // Nivel 1 - SILO Principal: Utensilios
          {
            id: "utensilios",
            name: "Utensilios de Cocina",
            type: "business_category",
            url: "/utensilios",
            level: 1,
            siloLevel: 1,
            inLinks: 25,
            outLinks: 12,
            pageRank: 0.74,
            size: 18,
            color: "#6366F1",
            keywords: ["cuchillos", "sartenes", "tablas de cortar"],
            traffic: 7200,
            brokenLinks: 4,
          },
          {
            id: "corte",
            name: "Utensilios de Corte",
            type: "business_category",
            url: "/utensilios/corte",
            level: 2,
            siloLevel: 2,
            inLinks: 15,
            outLinks: 6,
            pageRank: 0.65,
            size: 13,
            color: "#6366F1",
            keywords: ["cuchillos profesionales", "tablas de cortar"],
            traffic: 4500,
            brokenLinks: 1,
          },
          {
            id: "coccion",
            name: "Utensilios de Cocción",
            type: "business_category",
            url: "/utensilios/coccion",
            level: 2,
            siloLevel: 2,
            inLinks: 12,
            outLinks: 5,
            pageRank: 0.61,
            size: 12,
            color: "#6366F1",
            keywords: ["sartenes", "ollas", "woks"],
            traffic: 3800,
            brokenLinks: 2,
          },

          // Posts específicos
          {
            id: "arepas",
            name: "Arepas Tradicionales",
            type: "post",
            url: "/recetas/desayunos/arepas-tradicionales",
            level: 3,
            siloLevel: 3,
            inLinks: 15,
            outLinks: 5,
            pageRank: 0.65,
            size: 12,
            color: "#F59E0B",
            keywords: ["arepas venezolanas", "harina de maíz", "desayuno"],
            traffic: 3200,
            brokenLinks: 0,
          },
          {
            id: "smoothie",
            name: "Smoothie Verde",
            type: "post",
            url: "/recetas/desayunos/smoothie-verde",
            level: 3,
            siloLevel: 3,
            inLinks: 10,
            outLinks: 3,
            pageRank: 0.58,
            size: 10,
            color: "#F59E0B",
            keywords: ["smoothie saludable", "espinacas", "frutas"],
            traffic: 2800,
            brokenLinks: 1,
          },
          {
            id: "pasta",
            name: "Pasta Carbonara",
            type: "post",
            url: "/recetas/almuerzos/pasta-carbonara",
            level: 3,
            siloLevel: 3,
            inLinks: 12,
            outLinks: 4,
            pageRank: 0.62,
            size: 11,
            color: "#F59E0B",
            keywords: ["pasta italiana", "carbonara", "huevo"],
            traffic: 2900,
            brokenLinks: 0,
          },

          // Productos específicos (aparecen en múltiples categorías)
          {
            id: "vitamix",
            name: "Vitamix Professional",
            type: "product",
            url: "/productos/vitamix-professional",
            level: 3,
            siloLevel: 3,
            inLinks: 15,
            outLinks: 5,
            pageRank: 0.65,
            size: 12,
            color: "#EF4444",
            keywords: [
              "licuadora vitamix",
              "alta velocidad",
              "smoothies",
              "jugos",
            ],
            traffic: 2800,
            brokenLinks: 0,
          },
          {
            id: "cuchillos",
            name: "Cuchillos Profesionales",
            type: "product",
            url: "/productos/cuchillos-profesionales",
            level: 3,
            siloLevel: 3,
            inLinks: 18,
            outLinks: 6,
            pageRank: 0.58,
            size: 11,
            color: "#EF4444",
            keywords: ["cuchillos chef", "acero inoxidable", "corte", "cocina"],
            traffic: 2400,
            brokenLinks: 1,
          },
          {
            id: "sarten",
            name: "Sartén Antiadherente",
            type: "product",
            url: "/productos/sarten-antiadherente",
            level: 3,
            siloLevel: 3,
            inLinks: 12,
            outLinks: 4,
            pageRank: 0.48,
            size: 9,
            color: "#EF4444",
            keywords: ["sartén teflón", "antiadherente", "cocción", "huevos"],
            traffic: 1900,
            brokenLinks: 0,
          },
          {
            id: "ninja-blender",
            name: "Ninja Blender Pro",
            type: "product",
            url: "/productos/ninja-blender-pro",
            level: 3,
            siloLevel: 3,
            inLinks: 8,
            outLinks: 3,
            pageRank: 0.42,
            size: 8,
            color: "#EF4444",
            keywords: ["ninja blender", "licuadora", "batidos", "smoothies"],
            traffic: 1600,
            brokenLinks: 0,
          },
          {
            id: "wok-profesional",
            name: "Wok Profesional",
            type: "product",
            url: "/productos/wok-profesional",
            level: 3,
            siloLevel: 3,
            inLinks: 6,
            outLinks: 2,
            pageRank: 0.35,
            size: 7,
            color: "#EF4444",
            keywords: [
              "wok",
              "cocina asiática",
              "salteados",
              "alta temperatura",
            ],
            traffic: 1200,
            brokenLinks: 0,
          },

          // Páginas huérfanas o problemáticas
          {
            id: "blog-antiguo",
            name: "Blog Antiguo (404)",
            type: "post",
            url: "/blog-antiguo",
            level: 1,
            siloLevel: 0,
            inLinks: 0,
            outLinks: 0,
            pageRank: 0.05,
            size: 5,
            color: "#DC2626",
            keywords: [],
            traffic: 0,
            brokenLinks: 5,
          },
        ],
        links: [
          // Enlaces desde Home (SILO Level 0)
          {
            source: "home",
            target: "recetas",
            weight: 4,
            type: "internal",
            status: "active",
            color: "#10B981",
            anchorText: "Recetas de Cocina",
            traffic: 3200,
          },
          {
            source: "home",
            target: "electrodomesticos",
            weight: 4,
            type: "internal",
            status: "active",
            color: "#8B5CF6",
            anchorText: "Electrodomésticos",
            traffic: 2800,
          },
          {
            source: "home",
            target: "utensilios",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#6366F1",
            anchorText: "Utensilios de Cocina",
            traffic: 2100,
          },

          // Enlaces dentro del SILO Recetas (Level 1-2)
          {
            source: "recetas",
            target: "desayunos",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#10B981",
            anchorText: "Recetas de Desayuno",
            traffic: 1800,
          },
          {
            source: "recetas",
            target: "almuerzos",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#10B981",
            anchorText: "Recetas de Almuerzo",
            traffic: 2200,
          },
          {
            source: "recetas",
            target: "cenas",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#10B981",
            anchorText: "Recetas de Cena",
            traffic: 1500,
          },

          // Enlaces dentro del SILO Electrodomésticos (Level 1-2)
          {
            source: "electrodomesticos",
            target: "pequeños",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#8B5CF6",
            anchorText: "Electrodomésticos Pequeños",
            traffic: 2000,
          },
          {
            source: "electrodomesticos",
            target: "grandes",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#8B5CF6",
            anchorText: "Electrodomésticos Grandes",
            traffic: 1800,
          },

          // Enlaces dentro del SILO Utensilios (Level 1-2)
          {
            source: "utensilios",
            target: "corte",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#6366F1",
            anchorText: "Utensilios de Corte",
            traffic: 1600,
          },
          {
            source: "utensilios",
            target: "coccion",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#6366F1",
            anchorText: "Utensilios de Cocción",
            traffic: 1400,
          },

          // Enlaces a Posts específicos (Level 3)
          {
            source: "desayunos",
            target: "arepas",
            weight: 4,
            type: "internal",
            status: "active",
            color: "#F59E0B",
            anchorText: "Arepas Tradicionales",
            traffic: 800,
          },
          {
            source: "desayunos",
            target: "smoothie",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#F59E0B",
            anchorText: "Smoothie Verde",
            traffic: 700,
          },
          {
            source: "almuerzos",
            target: "pasta",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#F59E0B",
            anchorText: "Pasta Carbonara",
            traffic: 750,
          },

          // Enlaces a Productos desde múltiples categorías (arquitectura híbrida)
          {
            source: "pequeños",
            target: "vitamix",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Vitamix Professional",
            traffic: 600,
          },
          {
            source: "desayunos",
            target: "vitamix",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Licuadora para Smoothies",
            traffic: 400,
          },
          {
            source: "smoothie",
            target: "vitamix",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Vitamix Recomendada",
            traffic: 350,
          },
          {
            source: "corte",
            target: "cuchillos",
            weight: 3,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Cuchillos Profesionales",
            traffic: 650,
          },
          {
            source: "arepas",
            target: "cuchillos",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Cuchillos para Cortar",
            traffic: 300,
          },
          {
            source: "pasta",
            target: "cuchillos",
            weight: 1,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Cuchillos Chef",
            traffic: 250,
          },
          {
            source: "coccion",
            target: "sarten",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Sartén Antiadherente",
            traffic: 500,
          },
          {
            source: "desayunos",
            target: "sarten",
            weight: 1,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Sartén para Huevos",
            traffic: 200,
          },
          {
            source: "pequeños",
            target: "ninja-blender",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Ninja Blender Pro",
            traffic: 400,
          },
          {
            source: "smoothie",
            target: "ninja-blender",
            weight: 1,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Blender Alternativo",
            traffic: 150,
          },
          {
            source: "coccion",
            target: "wok-profesional",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Wok Profesional",
            traffic: 350,
          },
          {
            source: "almuerzos",
            target: "wok-profesional",
            weight: 1,
            type: "internal",
            status: "active",
            color: "#EF4444",
            anchorText: "Wok para Salteados",
            traffic: 200,
          },

          // Enlaces cruzados entre SILOs (SEO beneficiosos)
          {
            source: "recetas",
            target: "electrodomesticos",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#64748B",
            anchorText: "Electrodomésticos para Cocinar",
            traffic: 400,
          },
          {
            source: "recetas",
            target: "utensilios",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#64748B",
            anchorText: "Utensilios Necesarios",
            traffic: 350,
          },
          {
            source: "arepas",
            target: "cuchillos",
            weight: 1,
            type: "internal",
            status: "active",
            color: "#64748B",
            anchorText: "Cuchillos para Cortar",
            traffic: 200,
          },
          {
            source: "smoothie",
            target: "vitamix",
            weight: 2,
            type: "internal",
            status: "active",
            color: "#64748B",
            anchorText: "Licuadora Recomendada",
            traffic: 250,
          },

          // Enlaces rotos
          {
            source: "cenas",
            target: "blog-antiguo",
            weight: 1,
            type: "broken",
            status: "broken",
            color: "#DC2626",
            anchorText: "Recetas Antiguas",
            traffic: 0,
          },
          {
            source: "grandes",
            target: "blog-antiguo",
            weight: 1,
            type: "broken",
            status: "broken",
            color: "#DC2626",
            anchorText: "Catálogo Antiguo",
            traffic: 0,
          },

          // Enlaces con redirects
          {
            source: "home",
            target: "recetas",
            weight: 1,
            type: "internal",
            status: "redirect",
            color: "#F59E0B",
            anchorText: "Recetas (Redirigido)",
            traffic: 100,
          },
        ],
      };

      // Calcular métricas
      const totalPages = mockData.nodes.length;
      const totalLinks = mockData.links.length;
      const averagePageRank =
        mockData.nodes.reduce((sum, node) => sum + (node.pageRank || 0), 0) /
        totalPages;
      const maxConnections = Math.max(
        ...mockData.nodes.map((node) => node.inLinks + node.outLinks)
      );
      const brokenLinks = mockData.links.filter(
        (link) => link.status === "broken"
      ).length;
      const totalTraffic = mockData.nodes.reduce(
        (sum, node) => sum + (node.traffic || 0),
        0
      );

      setMetrics({
        totalPages,
        totalLinks,
        averagePageRank,
        maxConnections,
        brokenLinks,
        totalTraffic,
      });

      setData(mockData);

      // Análisis de enlaces internos
      analyzeInternalLinks(mockData);

      // Detección de problemas de arquitectura
      analyzeArchitectureProblems();

      // Análisis de flujo de tráfico
      analyzeTrafficFlow(mockData);

      // Generar sugerencias de optimización
      generateOptimizationSuggestions();
    } catch (error) {
      console.error("Error loading internal links data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Análisis de enlaces internos
  const analyzeInternalLinks = (data: any) => {
    const incomingLinks = new Map<string, number>();
    const outgoingLinks = new Map<string, number>();

    // Contar enlaces entrantes y salientes
    data.links.forEach((link: any) => {
      if (link.status === "active") {
        // Enlaces entrantes
        incomingLinks.set(
          link.target,
          (incomingLinks.get(link.target) || 0) + 1
        );
        // Enlaces salientes
        outgoingLinks.set(
          link.source,
          (outgoingLinks.get(link.source) || 0) + 1
        );
      }
    });

    // Top páginas con más enlaces entrantes
    const topIncoming = Array.from(incomingLinks.entries())
      .map(([pageId, count]) => {
        const page = data.nodes.find((n: any) => n.id === pageId);
        return {
          id: pageId,
          name: page?.name || "Página desconocida",
          incomingLinks: count,
          pageRank: page?.pageRank || 0,
          type: page?.type || "unknown",
        };
      })
      .sort((a, b) => b.incomingLinks - a.incomingLinks)
      .slice(0, 10);

    // Páginas huérfanas (sin enlaces entrantes)
    const orphanPages = data.nodes
      .filter((node: any) => !incomingLinks.has(node.id))
      .map((node: any) => ({
        id: node.id,
        name: node.name,
        type: node.type,
        pageRank: node.pageRank || 0,
        traffic: node.traffic || 0,
      }));

    // Páginas con pocos enlaces salientes
    const lowOutgoing = Array.from(outgoingLinks.entries())
      .filter(([_, count]) => count <= 2)
      .map(([pageId, count]) => {
        const page = data.nodes.find((n: any) => n.id === pageId);
        return {
          id: pageId,
          name: page?.name || "Página desconocida",
          outgoingLinks: count,
          pageRank: page?.pageRank || 0,
          type: page?.type || "unknown",
        };
      })
      .sort((a, b) => a.outgoingLinks - b.outgoingLinks)
      .slice(0, 10);

    setLinkAnalysis({
      topIncomingLinks: topIncoming,
      orphanPages,
      lowOutgoingLinks: lowOutgoing,
    });
  };

  // Detección de problemas de arquitectura
  const analyzeArchitectureProblems = () => {
    const redirectChains: any[] = [];
    const redirectLoops: any[] = [];
    const crawlingIssues: any[] = [];

    // Detectar cadenas de redirección (mock data)
    redirectChains.push({
      chain: ["pagina-vieja", "pagina-intermedia", "pagina-final"],
      length: 3,
      impact: "high",
    });

    // Detectar bucles de redirección (mock data)
    redirectLoops.push({
      loop: ["pagina-a", "pagina-b", "pagina-a"],
      impact: "critical",
    });

    // Detectar problemas de rastreo (mock data)
    crawlingIssues.push(
      {
        page: "pagina-bloqueada",
        issue: "Blocked by robots.txt",
        impact: "medium",
      },
      {
        page: "pagina-noindex",
        issue: "Has noindex tag",
        impact: "high",
      }
    );

    setArchitectureProblems({
      redirectChains,
      redirectLoops,
      crawlingIssues,
    });
  };

  // Análisis de flujo de tráfico
  const analyzeTrafficFlow = (data: any) => {
    // Rutas de navegación populares (mock data)
    const popularPaths = [
      {
        path: ["/", "/recetas", "/recetas/saludables"],
        sessions: 1250,
        conversionRate: 8.5,
      },
      {
        path: ["/", "/productos", "/productos/vitamix"],
        sessions: 980,
        conversionRate: 12.3,
      },
      {
        path: ["/", "/colecciones", "/colecciones/desayunos"],
        sessions: 750,
        conversionRate: 6.8,
      },
    ];

    // Páginas de salida (mock data)
    const exitPages = data.nodes
      .map((node: any) => ({
        id: node.id,
        name: node.name,
        exitRate: Math.random() * 40 + 20, // Mock: 20-60%
        sessions: Math.floor(Math.random() * 500) + 100,
        type: node.type,
      }))
      .sort((a: any, b: any) => b.exitRate - a.exitRate)
      .slice(0, 10);

    setTrafficFlow({
      popularPaths,
      exitPages,
    });
  };

  // Generar sugerencias de optimización
  const generateOptimizationSuggestions = () => {
    const suggestions: any[] = [];

    // Sugerencia para páginas huérfanas
    if (linkAnalysis.orphanPages.length > 0) {
      suggestions.push({
        type: "orphan_pages",
        priority: "high",
        title: "Páginas huérfanas detectadas",
        description: `${linkAnalysis.orphanPages.length} páginas no tienen enlaces internos`,
        action: "Agregar enlaces internos desde páginas relevantes",
      });
    }

    // Sugerencia para cadenas de redirección
    if (architectureProblems.redirectChains.length > 0) {
      suggestions.push({
        type: "redirect_chains",
        priority: "critical",
        title: "Cadenas de redirección detectadas",
        description: "Redirecciones múltiples ralentizan el rastreo",
        action: "Implementar redirección directa de A a C",
      });
    }

    // Sugerencia para enlazado interno
    suggestions.push({
      type: "internal_linking",
      priority: "medium",
      title: "Oportunidades de enlazado interno",
      description:
        "Algunas páginas pueden beneficiarse de más enlaces internos",
      action: "Revisar contenido y agregar enlaces relevantes",
    });

    setOptimizationSuggestions(suggestions);
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "home_post":
        return "Home Post";
      case "post_category":
        return "Categoría de Post";
      case "post":
        return "Post";
      case "business_category":
        return "Categoría de Negocio";
      case "product":
        return "Producto";
      default:
        return "Página";
    }
  };

  // Funciones para el estilo de la imagen manteniendo los tipos
  const getNodeColorByType = (node: PageNode) => {
    switch (node.type) {
      case "home_post":
        return "#FF6B6B"; // Coral para home general (/)
      case "post_category":
        return "#3498DB"; // Azul para home de posts (/colecciones, /recetas)
      case "business_category":
        return "#4ECDC4"; // Teal para categorías de negocio
      case "post":
        return "#F7DC6F"; // Beige para posts individuales
      case "product":
        return "#95A5A6"; // Gris para productos
      default:
        return "#6B7280";
    }
  };

  const getNodeSizeByType = (node: PageNode) => {
    switch (node.type) {
      case "home_post":
        return 30; // Home general (más grande)
      case "post_category":
        return 25; // Home de posts (/colecciones, /recetas)
      case "business_category":
        return 20; // Categorías de negocio
      case "post":
        return 12; // Posts individuales
      case "product":
        return 15; // Productos
      default:
        return 10;
    }
  };

  const getLinkDistance = (link: LinkEdge) => {
    const sourceNode = data.nodes.find((n) => n.id === link.source);
    const targetNode = data.nodes.find((n) => n.id === link.target);

    if (!sourceNode || !targetNode) return 80;

    // Enlaces desde home general (coral)
    if (sourceNode.type === "home_post") return 150;

    // Enlaces desde home de posts (/colecciones, /recetas)
    if (sourceNode.type === "post_category" && targetNode.type === "post")
      return 120;

    // Enlaces desde categorías de negocio a productos
    if (
      sourceNode.type === "business_category" &&
      targetNode.type === "product"
    )
      return 120;

    // NO se permiten enlaces entre categorías

    // Enlaces normales
    return 100;
  };

  const getLinkColor = (link: LinkEdge) => {
    const sourceNode = data.nodes.find((n) => n.id === link.source);
    const targetNode = data.nodes.find((n) => n.id === link.target);

    if (!sourceNode || !targetNode) return "#64748B";

    // Enlaces desde home general (coral)
    if (sourceNode.type === "home_post") return "#FF6B6B";

    // Enlaces desde home de posts (/colecciones, /recetas) a posts individuales
    if (sourceNode.type === "post_category" && targetNode.type === "post")
      return "#3498DB";

    // Enlaces desde categorías de negocio a productos
    if (
      sourceNode.type === "business_category" &&
      targetNode.type === "product"
    )
      return "#4ECDC4";

    // NO se permiten enlaces entre home de posts
    // NO se permiten enlaces entre categorías de negocio
    // NO se permiten enlaces cross-linking entre categorías

    // Enlaces normales
    return "#6BCEC6";
  };

  const getLinkThickness = (link: LinkEdge) => {
    const sourceNode = data.nodes.find((n) => n.id === link.source);
    const targetNode = data.nodes.find((n) => n.id === link.target);

    if (!sourceNode || !targetNode) return 2;

    // Enlaces desde home (más gruesos)
    if (sourceNode.type === "home_post") return 4;

    // NO se permiten enlaces entre categorías

    // Enlaces normales
    return 1;
  };

  const filteredNodes = data.nodes.filter((node) => {
    const matchesType = filterType === "all" || node.type === filterType;
    const matchesSearch =
      searchTerm === "" ||
      node.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const filteredLinks = data.links.filter((link) => {
    const sourceNode = filteredNodes.find((n) => n.id === link.source);
    const targetNode = filteredNodes.find((n) => n.id === link.target);
    const isVisible = sourceNode && targetNode;

    // Filtrar enlaces rotos según el toggle
    if (!showBrokenLinks && link.status === "broken") {
      return false;
    }

    return isVisible;
  });

  const handleNodeClick = (node: any) => {
    const pageNode = data.nodes.find((n) => n.id === node.id);
    setSelectedNode(pageNode || null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-500">Cargando arquitectura del sitio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <a
                href="/content"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a Contenido
              </a>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Network className="h-5 w-5 mr-2 text-blue-600" />
                  Análisis de Arquitectura SEO
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Auditoría completa de enlaces internos, problemas de
                  arquitectura y oportunidades de optimización
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 border-b border-gray-200">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Métricas de Arquitectura SEO
            </h2>
            <p className="text-gray-600">
              Resumen ejecutivo del estado actual de la arquitectura
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Total Páginas */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Páginas
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {metrics.totalPages}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Total de páginas indexadas
                  </span>
                  <div className="flex items-center text-green-600 text-xs">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                    Activo
                  </div>
                </div>
              </div>
            </div>

            {/* Enlaces Internos */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl">
                    <LinkIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Enlaces
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {metrics.totalLinks}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Enlaces internos activos
                  </span>
                  <div className="flex items-center text-blue-600 text-xs">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-1"></span>
                    {((metrics.totalLinks / metrics.totalPages) * 100).toFixed(
                      1
                    )}
                    % cobertura
                  </div>
                </div>
              </div>
            </div>

            {/* Page Rank Promedio */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      PageRank
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {metrics.averagePageRank.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Autoridad promedio
                  </span>
                  <div className="flex items-center text-purple-600 text-xs">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-1"></span>
                    {metrics.averagePageRank >= 0.5
                      ? "Alto"
                      : metrics.averagePageRank >= 0.3
                      ? "Medio"
                      : "Bajo"}
                  </div>
                </div>
              </div>
            </div>

            {/* Max Conexiones */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Conexiones
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {metrics.maxConnections}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Máx. conexiones por página
                  </span>
                  <div className="flex items-center text-orange-600 text-xs">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-1"></span>
                    Hub principal
                  </div>
                </div>
              </div>
            </div>

            {/* Enlaces Rotos */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl">
                    <LinkIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rotos
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {metrics.brokenLinks}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Enlaces que requieren atención
                  </span>
                  <div className="flex items-center text-red-600 text-xs">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
                    {metrics.brokenLinks > 0
                      ? "Requiere acción"
                      : "Sin problemas"}
                  </div>
                </div>
              </div>
            </div>

            {/* Tráfico Total */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl">
                    <Eye className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tráfico
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {(metrics.totalTraffic / 1000).toFixed(1)}K
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Sesiones mensuales
                  </span>
                  <div className="flex items-center text-indigo-600 text-xs">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-1"></span>
                    {metrics.totalTraffic > 100000
                      ? "Alto tráfico"
                      : "Tráfico moderado"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Resumen Ejecutivo */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Estado General de la Arquitectura
                </h3>
                <p className="text-gray-600 text-sm">
                  {metrics.brokenLinks === 0 && metrics.averagePageRank >= 0.5
                    ? "✅ Arquitectura en excelente estado - Sin problemas críticos detectados"
                    : metrics.brokenLinks <= 3 && metrics.averagePageRank >= 0.3
                    ? "⚠️ Arquitectura en buen estado - Algunas mejoras recomendadas"
                    : "🔴 Arquitectura requiere atención - Problemas críticos detectados"}
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {metrics.brokenLinks === 0 && metrics.averagePageRank >= 0.5
                    ? "95"
                    : metrics.brokenLinks <= 3 && metrics.averagePageRank >= 0.3
                    ? "78"
                    : "45"}
                </div>
                <div className="text-sm text-gray-500">Score SEO</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {/* Search */}
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar páginas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos los tipos</option>
              <option value="home_post">Home Posts</option>
              <option value="post_category">Categorías de Post</option>
              <option value="post">Posts</option>
              <option value="business_category">Categorías de Negocio</option>
              <option value="product">Productos</option>
            </select>

            {/* Stats */}
            <div className="text-sm text-gray-500">
              {filteredNodes.length} nodos, {filteredLinks.length} enlaces
            </div>

            {/* Tabs */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveTab("analysis")}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  activeTab === "analysis"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Target className="h-4 w-4 mr-1 inline" />
                Análisis SEO
              </button>
              <button
                onClick={() => setActiveTab("network")}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  activeTab === "network"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Network className="h-4 w-4 mr-1 inline" />
                Red
              </button>
              <button
                onClick={() => setActiveTab("table")}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  activeTab === "table"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <BarChart3 className="h-4 w-4 mr-1 inline" />
                Tabla
              </button>
            </div>

            {/* Show Broken Links Toggle */}
            <div className="flex items-center space-x-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={showBrokenLinks}
                  onChange={(e) => setShowBrokenLinks(e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-600">
                  Mostrar enlaces rotos
                </span>
              </label>
            </div>
          </div>

          <div className="text-sm text-gray-500">
            {filteredNodes.length} páginas • {filteredLinks.length} enlaces
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Analysis Tab */}
        {activeTab === "analysis" ? (
          <div className="space-y-8">
            {/* Analysis Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Análisis de Enlaces Internos */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Análisis de Enlaces Internos
                </h3>

                <div className="space-y-4">
                  {/* Top páginas con enlaces entrantes */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">
                      Páginas con más enlaces entrantes
                    </h4>
                    <div className="space-y-2">
                      {linkAnalysis.topIncomingLinks
                        .slice(0, 5)
                        .map((page, index) => (
                          <div
                            key={page.id}
                            className="flex items-center justify-between p-2 bg-gray-50 rounded"
                          >
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-medium text-gray-500">
                                #{index + 1}
                              </span>
                              <span className="text-sm text-gray-900">
                                {page.name}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="text-sm font-medium text-blue-600">
                                {page.incomingLinks}
                              </span>
                              <span className="text-xs text-gray-500 ml-1">
                                enlaces
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Páginas huérfanas */}
                  <div>
                    <h4 className="text-sm font-medium text-red-700 mb-2">
                      Páginas huérfanas ({linkAnalysis.orphanPages.length})
                    </h4>
                    <div className="space-y-2">
                      {linkAnalysis.orphanPages.slice(0, 3).map((page) => (
                        <div
                          key={page.id}
                          className="flex items-center justify-between p-2 bg-red-50 rounded"
                        >
                          <span className="text-sm text-gray-900">
                            {page.name}
                          </span>
                          <span className="text-xs text-red-600">
                            Sin enlaces
                          </span>
                        </div>
                      ))}
                      {linkAnalysis.orphanPages.length > 3 && (
                        <div className="text-xs text-gray-500 text-center">
                          +{linkAnalysis.orphanPages.length - 3} más...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Problemas de Arquitectura */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Problemas de Arquitectura
                </h3>

                <div className="space-y-4">
                  {/* Cadenas de redirección */}
                  <div>
                    <h4 className="text-sm font-medium text-orange-700 mb-2">
                      Cadenas de Redirección
                    </h4>
                    <div className="space-y-2">
                      {architectureProblems.redirectChains.map(
                        (chain, index) => (
                          <div key={index} className="p-2 bg-orange-50 rounded">
                            <div className="text-sm text-gray-900">
                              {chain.chain.join(" → ")}
                            </div>
                            <div className="text-xs text-orange-600">
                              Longitud: {chain.length} • Impacto: {chain.impact}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Bucles de redirección */}
                  <div>
                    <h4 className="text-sm font-medium text-red-700 mb-2">
                      Bucles de Redirección
                    </h4>
                    <div className="space-y-2">
                      {architectureProblems.redirectLoops.map((loop, index) => (
                        <div key={index} className="p-2 bg-red-50 rounded">
                          <div className="text-sm text-gray-900">
                            {loop.loop.join(" → ") + " → ..."}
                          </div>
                          <div className="text-xs text-red-600">
                            Impacto: {loop.impact}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Problemas de rastreo */}
                  <div>
                    <h4 className="text-sm font-medium text-yellow-700 mb-2">
                      Problemas de Rastreo
                    </h4>
                    <div className="space-y-2">
                      {architectureProblems.crawlingIssues.map(
                        (issue, index) => (
                          <div key={index} className="p-2 bg-yellow-50 rounded">
                            <div className="text-sm text-gray-900">
                              {issue.page}
                            </div>
                            <div className="text-xs text-yellow-600">
                              {issue.issue}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Flujo de Tráfico y Sugerencias */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Flujo de Tráfico */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Flujo de Tráfico
                </h3>

                <div className="space-y-4">
                  {/* Rutas populares */}
                  <div>
                    <h4 className="text-sm font-medium text-green-700 mb-2">
                      Rutas de Navegación Populares
                    </h4>
                    <div className="space-y-2">
                      {trafficFlow.popularPaths.map((path, index) => (
                        <div key={index} className="p-2 bg-green-50 rounded">
                          <div className="text-sm text-gray-900">
                            {path.path.join(" → ")}
                          </div>
                          <div className="flex justify-between text-xs text-green-600">
                            <span>{path.sessions} sesiones</span>
                            <span>{path.conversionRate}% conversión</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Páginas de salida */}
                  <div>
                    <h4 className="text-sm font-medium text-red-700 mb-2">
                      Páginas de Salida (Top 3)
                    </h4>
                    <div className="space-y-2">
                      {trafficFlow.exitPages.slice(0, 3).map((page) => (
                        <div key={page.id} className="p-2 bg-red-50 rounded">
                          <div className="text-sm text-gray-900">
                            {page.name}
                          </div>
                          <div className="flex justify-between text-xs text-red-600">
                            <span>
                              Tasa de salida: {page.exitRate.toFixed(1)}%
                            </span>
                            <span>{page.sessions} sesiones</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sugerencias de Optimización */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Sugerencias de Optimización
                </h3>

                <div className="space-y-3">
                  {optimizationSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded ${
                        suggestion.priority === "critical"
                          ? "bg-red-50 border border-red-200"
                          : suggestion.priority === "high"
                          ? "bg-orange-50 border border-orange-200"
                          : "bg-blue-50 border border-blue-200"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900">
                            {suggestion.title}
                          </h4>
                          <p className="text-xs text-gray-600 mt-1">
                            {suggestion.description}
                          </p>
                          <p className="text-xs text-blue-600 mt-1 font-medium">
                            Acción: {suggestion.action}
                          </p>
                        </div>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            suggestion.priority === "critical"
                              ? "bg-red-100 text-red-700"
                              : suggestion.priority === "high"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {suggestion.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === "network" ? (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Arquitectura Híbrida
              </h2>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>Home (Level 0)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Categorías (Level 1)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span>Subcategorías (Level 2)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>Posts (Level 3)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Productos (Cross-linking)</span>
                </div>
              </div>
            </div>

            {/* Arquitectura Híbrida Visualization */}
            <div className="space-y-8">
              {/* Level 0 - Home */}
              <div className="flex justify-center">
                <div className="bg-blue-100 border-2 border-blue-300 rounded-lg p-4 text-center">
                  <div className="w-6 h-6 bg-blue-500 rounded-full mx-auto mb-2"></div>
                  <h3 className="font-semibold text-blue-900">
                    Página Principal
                  </h3>
                  <p className="text-sm text-blue-700">Level 0</p>
                  <p className="text-xs text-blue-600">PageRank: 0.95</p>
                </div>
              </div>

              {/* Level 1 - Categorías Principales */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.nodes
                  .filter((n) => n.siloLevel === 1)
                  .map((category) => (
                    <div
                      key={category.id}
                      className="bg-green-50 border-2 border-green-200 rounded-lg p-4"
                    >
                      <div className="text-center mb-4">
                        <div className="w-5 h-5 bg-green-500 rounded-full mx-auto mb-2"></div>
                        <h3 className="font-semibold text-green-900">
                          {category.name}
                        </h3>
                        <p className="text-sm text-green-700">
                          Level 1 - Categoría
                        </p>
                        <p className="text-xs text-green-600">
                          PageRank: {category.pageRank?.toFixed(2)}
                        </p>
                      </div>

                      {/* Level 2 - Subcategorías */}
                      <div className="space-y-2">
                        {data.nodes
                          .filter(
                            (n) =>
                              n.siloLevel === 2 &&
                              data.links.some(
                                (l) =>
                                  l.source === category.id && l.target === n.id
                              )
                          )
                          .map((subcat) => (
                            <div
                              key={subcat.id}
                              className="bg-purple-50 border border-purple-200 rounded p-2"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="w-3 h-3 bg-purple-500 rounded-full inline-block mr-2"></div>
                                  <span className="text-sm font-medium text-purple-900">
                                    {subcat.name}
                                  </span>
                                </div>
                                <span className="text-xs text-purple-600">
                                  {subcat.pageRank?.toFixed(2)}
                                </span>
                              </div>

                              {/* Level 3 - Posts */}
                              <div className="ml-5 mt-1 space-y-1">
                                {data.nodes
                                  .filter(
                                    (n) =>
                                      n.siloLevel === 3 &&
                                      n.type === "post" &&
                                      data.links.some(
                                        (l) =>
                                          l.source === subcat.id &&
                                          l.target === n.id
                                      )
                                  )
                                  .map((post) => (
                                    <div
                                      key={post.id}
                                      className="bg-yellow-50 border border-yellow-200 rounded p-1"
                                    >
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <div className="w-2 h-2 bg-yellow-500 rounded-full inline-block mr-2"></div>
                                          <span className="text-xs text-yellow-900">
                                            {post.name}
                                          </span>
                                        </div>
                                        <span className="text-xs text-yellow-600">
                                          {post.pageRank?.toFixed(2)}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
              </div>

              {/* Productos con Cross-linking */}
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
                <h3 className="font-semibold text-red-900 mb-4 text-center">
                  🔗 Productos con Cross-linking (Aparecen en múltiples
                  categorías)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.nodes
                    .filter((n) => n.type === "product")
                    .map((product) => {
                      const linkingPages = data.links
                        .filter((l) => l.target === product.id)
                        .map((l) => data.nodes.find((n) => n.id === l.source))
                        .filter(Boolean);

                      return (
                        <div
                          key={product.id}
                          className="bg-white border border-red-300 rounded-lg p-4"
                        >
                          <div className="text-center mb-3">
                            <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
                            <h4 className="font-medium text-red-900 text-sm">
                              {product.name}
                            </h4>
                            <p className="text-xs text-red-600">
                              PageRank: {product.pageRank?.toFixed(2)}
                            </p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-xs text-red-700 font-medium">
                              Enlazado desde:
                            </p>
                            {linkingPages.slice(0, 3).map((page, index) => (
                              <div
                                key={index}
                                className="text-xs text-red-600 bg-red-100 rounded px-2 py-1"
                              >
                                {page?.name}
                              </div>
                            ))}
                            {linkingPages.length > 3 && (
                              <div className="text-xs text-red-500">
                                +{linkingPages.length - 3} más...
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Páginas problemáticas */}
              {data.nodes.filter((n) => n.brokenLinks && n.brokenLinks > 0)
                .length > 0 && (
                <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                  <h3 className="font-semibold text-red-900 mb-3">
                    ⚠️ Páginas con Problemas
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {data.nodes
                      .filter((n) => n.brokenLinks && n.brokenLinks > 0)
                      .map((problematic) => (
                        <div
                          key={problematic.id}
                          className="bg-red-100 border border-red-300 rounded p-3"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="w-3 h-3 bg-red-500 rounded-full inline-block mr-2"></div>
                              <span className="text-sm font-medium text-red-900">
                                {problematic.name}
                              </span>
                            </div>
                            <span className="text-xs text-red-600">
                              {problematic.brokenLinks} enlaces rotos
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : activeTab === "network" ? (
          <div className="space-y-6">
            {/* Network Visualization */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Red de Enlaces Internos
                  </h2>
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: "#FF6B6B" }}
                        ></div>
                        <span>Home General (/)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: "#3498DB" }}
                        ></div>
                        <span>Home Posts (/colecciones, /recetas)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: "#4ECDC4" }}
                        ></div>
                        <span>Categorías Negocio</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: "#F7DC6F" }}
                        ></div>
                        <span>Posts (/recetas/saludables)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: "#95A5A6" }}
                        ></div>
                        <span>Productos</span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-400 italic">
                      Solo el Home General puede enlazar a categorías y home de
                      posts
                    </div>
                  </div>
                </div>

                {/* Network Graph */}
                <div className="h-[500px] bg-gray-50 rounded-lg p-4">
                  <ResponsiveNetwork
                    data={{
                      nodes: filteredNodes.map((node) => ({
                        id: node.id,
                        value: node.size || 10,
                        color: getNodeColorByType(node),
                        nodeType: node.type,
                      })),
                      links: filteredLinks.map((link) => ({
                        source: link.source,
                        target: link.target,
                        distance: getLinkDistance(link),
                        color: getLinkColor(link),
                        weight: getLinkThickness(link),
                      })),
                    }}
                    margin={{ top: 80, right: 80, bottom: 80, left: 80 }}
                    linkDistance={(link) => link.distance}
                    centeringStrength={0.9}
                    repulsivity={80}
                    iterations={400}
                    nodeSize={(n) => {
                      const node = filteredNodes.find(
                        (node) => node.id === n.id
                      );
                      return node ? getNodeSizeByType(node) : 10;
                    }}
                    activeNodeSize={(n) => {
                      const node = filteredNodes.find(
                        (node) => node.id === n.id
                      );
                      return node ? getNodeSizeByType(node) * 1.3 : 13;
                    }}
                    nodeColor={(n) => n.color}
                    nodeBorderWidth={1}
                    nodeBorderColor={{
                      from: "color",
                      modifiers: [["darker", 0.3]],
                    }}
                    linkThickness={(link) => {
                      const linkData = filteredLinks.find(
                        (l) =>
                          l.source === link.source.id &&
                          l.target === link.target.id
                      );
                      return linkData ? getLinkThickness(linkData) : 2;
                    }}
                    linkColor={{ from: "color", modifiers: [["opacity", 0.7]] }}
                    onClick={handleNodeClick}
                    animate={true}
                    motionConfig="gentle"
                  />
                </div>
              </div>
            </div>

            {/* Node Details Panel */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Info className="h-5 w-5 mr-2 text-blue-600" />
                  Detalles del Nodo
                </h3>

                {selectedNode ? (
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center mb-2">
                        <div
                          className="w-4 h-4 rounded-full mr-2"
                          style={{ backgroundColor: selectedNode.color }}
                        ></div>
                        <span className="font-medium text-gray-900">
                          {selectedNode.name}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {getTypeLabel(selectedNode.type)} • SILO Level{" "}
                        {selectedNode.siloLevel}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-blue-600 font-medium">
                          Enlaces Entrantes
                        </p>
                        <p className="text-blue-900 font-bold text-lg">
                          {selectedNode.inLinks}
                        </p>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg">
                        <p className="text-green-600 font-medium">
                          Enlaces Salientes
                        </p>
                        <p className="text-green-900 font-bold text-lg">
                          {selectedNode.outLinks}
                        </p>
                      </div>
                    </div>

                    <div className="bg-purple-50 p-3 rounded-lg">
                      <p className="text-purple-600 font-medium text-sm">
                        Page Rank
                      </p>
                      <p className="text-purple-900 font-bold text-xl">
                        {selectedNode.pageRank?.toFixed(2)}
                      </p>
                    </div>

                    <div className="bg-orange-50 p-3 rounded-lg">
                      <p className="text-orange-600 font-medium text-sm">
                        Tráfico Mensual
                      </p>
                      <p className="text-orange-900 font-bold text-lg">
                        {selectedNode.traffic?.toLocaleString()} vistas
                      </p>
                    </div>

                    {selectedNode.brokenLinks &&
                      selectedNode.brokenLinks > 0 && (
                        <div className="bg-red-50 p-3 rounded-lg">
                          <p className="text-red-600 font-medium text-sm">
                            ⚠️ Enlaces Rotos
                          </p>
                          <p className="text-red-900 font-bold text-lg">
                            {selectedNode.brokenLinks}
                          </p>
                        </div>
                      )}

                    {selectedNode.keywords &&
                      selectedNode.keywords.length > 0 && (
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-gray-600 font-medium text-sm mb-2">
                            Keywords
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {selectedNode.keywords.map((keyword, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-200 text-gray-800 text-xs rounded"
                              >
                                {keyword}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-600 font-medium text-sm">URL</p>
                      <p className="text-gray-900 text-sm break-all">
                        {selectedNode.url}
                      </p>
                    </div>

                    {/* Enlaces salientes */}
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-600 font-medium text-sm mb-2">
                        Enlaces Salientes
                      </p>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {data.links
                          .filter((link) => link.source === selectedNode.id)
                          .map((link, index) => {
                            const targetNode = data.nodes.find(
                              (n) => n.id === link.target
                            );
                            const linkColor =
                              link.status === "broken"
                                ? "#DC2626"
                                : link.status === "redirect"
                                ? "#F59E0B"
                                : "#059669";
                            return (
                              <div
                                key={index}
                                className="flex items-center justify-between text-xs"
                              >
                                <div className="flex items-center">
                                  <div
                                    className="w-2 h-2 rounded-full mr-2"
                                    style={{ backgroundColor: linkColor }}
                                  ></div>
                                  <span className="text-gray-700">
                                    {targetNode?.name}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-gray-500">
                                    {link.anchorText}
                                  </span>
                                  {link.traffic && link.traffic > 0 && (
                                    <span className="text-green-600">
                                      {link.traffic}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>

                    {/* Enlaces entrantes */}
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-600 font-medium text-sm mb-2">
                        Enlaces Entrantes
                      </p>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {data.links
                          .filter((link) => link.target === selectedNode.id)
                          .map((link, index) => {
                            const sourceNode = data.nodes.find(
                              (n) => n.id === link.source
                            );
                            const linkColor =
                              link.status === "broken"
                                ? "#DC2626"
                                : link.status === "redirect"
                                ? "#F59E0B"
                                : "#059669";
                            return (
                              <div
                                key={index}
                                className="flex items-center justify-between text-xs"
                              >
                                <div className="flex items-center">
                                  <div
                                    className="w-2 h-2 rounded-full mr-2"
                                    style={{ backgroundColor: linkColor }}
                                  ></div>
                                  <span className="text-gray-700">
                                    {sourceNode?.name}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-gray-500">
                                    {link.anchorText}
                                  </span>
                                  {link.traffic && link.traffic > 0 && (
                                    <span className="text-green-600">
                                      {link.traffic}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Network className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm">
                      Haz clic en un nodo para ver sus detalles
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : activeTab === "table" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pages Table */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Páginas ({filteredNodes.length})
                </h2>
              </div>
              <div className="overflow-x-auto max-h-96">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Página
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Enlaces
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Page Rank
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredNodes.map((node) => (
                      <tr key={node.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: node.color }}
                              ></div>
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">
                                {node.name}
                              </div>
                              <div className="text-sm text-gray-500">
                                {getTypeLabel(node.type)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            <div className="flex items-center space-x-4">
                              <span className="flex items-center">
                                <LinkIcon className="h-3 w-3 mr-1 text-green-500" />
                                {node.inLinks}
                              </span>
                              <span className="flex items-center">
                                <LinkIcon className="h-3 w-3 mr-1 text-blue-500" />
                                {node.outLinks}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-900">
                            {node.pageRank?.toFixed(2)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Links Table */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Enlaces ({filteredLinks.length})
                </h2>
              </div>
              <div className="overflow-x-auto max-h-96">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Desde
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hacia
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Peso
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredLinks.map((link, index) => {
                      const sourceNode = data.nodes.find(
                        (n) => n.id === link.source
                      );
                      const targetNode = data.nodes.find(
                        (n) => n.id === link.target
                      );
                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {sourceNode?.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {targetNode?.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm text-gray-900">
                              {link.weight}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Architecture;
