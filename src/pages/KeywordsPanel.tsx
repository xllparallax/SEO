import { useState, useEffect, useRef } from "react";
import {
  Search,
  Upload,
  Plus,
  Edit,
  Trash2,
  Filter,
  Download,
  Tag,
  TrendingUp,
  BarChart3,
  Target,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  FileSpreadsheet,
  Link,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import KeywordRelationsModal from "../components/KeywordRelationsModal";

interface Keyword {
  id: string;
  keywordText: string;
  searchVolume: number;
  competition: string;
  difficultyScore: number;
  ctr: number;
  cpc: number;
  searchIntent: string;
  seasonality: string;
  isTrending: boolean;
  trendingScore: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

interface KeywordImportResult {
  success: boolean;
  imported: number;
  errors: string[];
  duplicates: number;
}

// Función para formatear números
const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

// Función para obtener color de competencia
const getCompetitionColor = (competition: string) => {
  switch (competition.toLowerCase()) {
    case "low":
      return "text-green-600 bg-green-100";
    case "medium":
      return "text-yellow-600 bg-yellow-100";
    case "high":
      return "text-red-600 bg-red-100";
    default:
      return "text-gray-600 bg-gray-100";
  }
};

// Función para obtener color de intención de búsqueda
const getSearchIntentColor = (intent: string) => {
  switch (intent.toLowerCase()) {
    case "informational":
      return "text-blue-600 bg-blue-100";
    case "transactional":
      return "text-green-600 bg-green-100";
    case "navigational":
      return "text-purple-600 bg-purple-100";
    default:
      return "text-gray-600 bg-gray-100";
  }
};

export default function KeywordsPanel() {
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCompetition, setFilterCompetition] = useState("all");
  const [filterIntent, setFilterIntent] = useState("all");
  const [showTrendingOnly, setShowTrendingOnly] = useState(false);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importResult, setImportResult] = useState<KeywordImportResult | null>(
    null
  );
  const [showRelationsModal, setShowRelationsModal] = useState(false);
  const [selectedKeyword, setSelectedKeyword] = useState<Keyword | null>(null);
  const [sortField, setSortField] = useState<string>("keywordText");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadKeywords();
  }, []);

  const loadKeywords = async () => {
    try {
      setLoading(true);
      // Mock data basado en el schema
      const mockKeywords: Keyword[] = [
        {
          id: "keyword-001",
          keywordText: "recetas saludables",
          searchVolume: 45000,
          competition: "medium",
          difficultyScore: 65.5,
          ctr: 3.2,
          cpc: 1.45,
          searchIntent: "informational",
          seasonality: "stable",
          isTrending: true,
          trendingScore: 85,
          organizationId: "org-001",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T10:00:00Z",
        },
        {
          id: "keyword-002",
          keywordText: "desayunos rápidos",
          searchVolume: 32000,
          competition: "low",
          difficultyScore: 45.2,
          ctr: 4.1,
          cpc: 1.2,
          searchIntent: "informational",
          seasonality: "stable",
          isTrending: false,
          trendingScore: 60,
          organizationId: "org-001",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T10:00:00Z",
        },
        {
          id: "keyword-003",
          keywordText: "comprar electrodomésticos",
          searchVolume: 28000,
          competition: "high",
          difficultyScore: 78.7,
          ctr: 2.8,
          cpc: 2.35,
          searchIntent: "transactional",
          seasonality: "stable",
          isTrending: true,
          trendingScore: 75,
          organizationId: "org-001",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T10:00:00Z",
        },
        {
          id: "keyword-004",
          keywordText: "licuadora vitamix",
          searchVolume: 15000,
          competition: "medium",
          difficultyScore: 55.4,
          ctr: 5.2,
          cpc: 1.95,
          searchIntent: "transactional",
          seasonality: "stable",
          isTrending: false,
          trendingScore: 45,
          organizationId: "org-001",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T10:00:00Z",
        },
        {
          id: "keyword-005",
          keywordText: "rutina fitness casa",
          searchVolume: 25000,
          competition: "low",
          difficultyScore: 42.1,
          ctr: 3.8,
          cpc: 1.15,
          searchIntent: "informational",
          seasonality: "seasonal",
          isTrending: true,
          trendingScore: 90,
          organizationId: "org-001",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T10:00:00Z",
        },
        {
          id: "keyword-006",
          keywordText: "smartphone 2024",
          searchVolume: 85000,
          competition: "high",
          difficultyScore: 82.3,
          ctr: 2.5,
          cpc: 3.25,
          searchIntent: "navigational",
          seasonality: "stable",
          isTrending: false,
          trendingScore: 35,
          organizationId: "org-001",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T10:00:00Z",
        },
      ];

      setKeywords(mockKeywords);
    } catch (error) {
      console.error("Error loading keywords:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredKeywords = keywords.filter((keyword) => {
    const matchesSearch = keyword.keywordText
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCompetition =
      filterCompetition === "all" || keyword.competition === filterCompetition;
    const matchesIntent =
      filterIntent === "all" || keyword.searchIntent === filterIntent;
    const matchesTrending = !showTrendingOnly || keyword.isTrending;

    return (
      matchesSearch && matchesCompetition && matchesIntent && matchesTrending
    );
  });

  // Resetear página cuando cambien los filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterCompetition, filterIntent, showTrendingOnly]);

  // Función de ordenamiento
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Ordenar keywords
  const sortedKeywords = [...filteredKeywords].sort((a, b) => {
    let aValue: any = a[sortField as keyof Keyword];
    let bValue: any = b[sortField as keyof Keyword];

    // Manejo especial para campos de texto
    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (sortDirection === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Paginación
  const totalPages = Math.ceil(sortedKeywords.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedKeywords = sortedKeywords.slice(startIndex, endIndex);

  // Función para obtener el ícono de ordenamiento
  const getSortIcon = (field: string) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3 w-3 text-gray-400" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="h-3 w-3 text-blue-600" />
    ) : (
      <ArrowDown className="h-3 w-3 text-blue-600" />
    );
  };

  const handleSelectKeyword = (keywordId: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(keywordId)
        ? prev.filter((id) => id !== keywordId)
        : [...prev, keywordId]
    );
  };

  const handleSelectAll = () => {
    if (selectedKeywords.length === paginatedKeywords.length) {
      setSelectedKeywords([]);
    } else {
      setSelectedKeywords(paginatedKeywords.map((k) => k.id));
    }
  };

  const handleImportExcel = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      // Simular importación de Excel
      const mockResult: KeywordImportResult = {
        success: true,
        imported: 25,
        errors: ["Fila 5: Formato de volumen de búsqueda inválido"],
        duplicates: 3,
      };

      setImportResult(mockResult);
      setShowImportModal(true);

      // Limpiar el input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Error importing Excel:", error);
    }
  };

  const handleExportKeywords = () => {
    // Crear CSV con keywords seleccionadas
    const selectedKeywordsData = keywords.filter((k) =>
      selectedKeywords.includes(k.id)
    );

    const csvContent = [
      [
        "Keyword",
        "Volumen de Búsqueda",
        "Competencia",
        "CTR",
        "CPC",
        "Intención",
        "Dificultad",
      ],
      ...selectedKeywordsData.map((k) => [
        k.keywordText,
        k.searchVolume.toString(),
        k.competition,
        k.ctr.toString(),
        k.cpc.toString(),
        k.searchIntent,
        k.difficultyScore.toString(),
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "keywords.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleOpenRelationsModal = (keyword: Keyword) => {
    setSelectedKeyword(keyword);
    setShowRelationsModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando keywords...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <div>
              <h1 className="text-lg font-medium text-gray-900 flex items-center">
                <Tag className="h-5 w-5 mr-2 text-blue-600" />
                Gestión de Keywords
              </h1>
              <p className="text-sm text-gray-500">
                Administra tus palabras clave y sus relaciones con el contenido
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <Upload className="h-3 w-3" />
                Importar Excel
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                <Plus className="h-3 w-3" />
                Nueva Keyword
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Keywords</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {keywords.length}
                </p>
              </div>
              <Tag className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Trending</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {keywords.filter((k) => k.isTrending).length}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Volumen Promedio</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatNumber(
                    keywords.reduce((sum, k) => sum + k.searchVolume, 0) /
                      keywords.length
                  )}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Dificultad Promedio</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {Math.round(
                    keywords.reduce((sum, k) => sum + k.difficultyScore, 0) /
                      keywords.length
                  )}
                </p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <select
              value={filterCompetition}
              onChange={(e) => setFilterCompetition(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Todas las competencias</option>
              <option value="low">Baja competencia</option>
              <option value="medium">Competencia media</option>
              <option value="high">Alta competencia</option>
            </select>

            <select
              value={filterIntent}
              onChange={(e) => setFilterIntent(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Todas las intenciones</option>
              <option value="informational">Informativa</option>
              <option value="transactional">Transaccional</option>
              <option value="navigational">Navegacional</option>
            </select>

            <button
              onClick={() => setShowTrendingOnly(!showTrendingOnly)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                showTrendingOnly
                  ? "bg-green-100 text-green-700 border border-green-200"
                  : "bg-gray-100 text-gray-700 border border-gray-200"
              }`}
            >
              {showTrendingOnly ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeOff className="h-4 w-4" />
              )}
              Solo Trending
            </button>

            {selectedKeywords.length > 0 && (
              <button
                onClick={handleExportKeywords}
                className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                Exportar ({selectedKeywords.length})
              </button>
            )}
          </div>
        </div>

        {/* Tabla de Keywords */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Tag className="h-5 w-5 mr-2 text-blue-600" />
                  Keywords ({filteredKeywords.length})
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Gestiona tus palabras clave y sus métricas
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSelectAll}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  {selectedKeywords.length === filteredKeywords.length
                    ? "Deseleccionar todo"
                    : "Seleccionar todo"}
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <input
                      type="checkbox"
                      checked={
                        paginatedKeywords.length > 0 &&
                        selectedKeywords.length === paginatedKeywords.length
                      }
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("keywordText")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Keyword</span>
                      {getSortIcon("keywordText")}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("searchVolume")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Volumen</span>
                      {getSortIcon("searchVolume")}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("competition")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Competencia</span>
                      {getSortIcon("competition")}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("ctr")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>CTR</span>
                      {getSortIcon("ctr")}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("cpc")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>CPC</span>
                      {getSortIcon("cpc")}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("searchIntent")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Intención</span>
                      {getSortIcon("searchIntent")}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("difficultyScore")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Dificultad</span>
                      {getSortIcon("difficultyScore")}
                    </div>
                  </th>
                  <th
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => handleSort("trendingScore")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Trending</span>
                      {getSortIcon("trendingScore")}
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedKeywords.map((keyword) => (
                  <tr
                    key={keyword.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedKeywords.includes(keyword.id)}
                        onChange={() => handleSelectKeyword(keyword.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <Tag className="h-4 w-4 text-gray-400" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                            {keyword.keywordText}
                          </div>
                          <div className="text-xs text-gray-500">
                            ID: {keyword.id.slice(0, 8)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        {formatNumber(keyword.searchVolume)}
                      </div>
                      <div className="text-xs text-gray-500">búsquedas/mes</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCompetitionColor(
                          keyword.competition
                        )}`}
                      >
                        {keyword.competition}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        {keyword.ctr}%
                      </div>
                      <div className="text-xs text-gray-500">click rate</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        ${keyword.cpc}
                      </div>
                      <div className="text-xs text-gray-500">costo/click</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSearchIntentColor(
                          keyword.searchIntent
                        )}`}
                      >
                        {keyword.searchIntent}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-gray-900">
                            {keyword.difficultyScore}
                          </div>
                          <div className="text-xs text-gray-500">
                            dificultad
                          </div>
                        </div>
                        <div className="w-8 h-2 bg-gray-200 rounded-full ml-2">
                          <div
                            className="h-2 bg-blue-600 rounded-full"
                            style={{ width: `${keyword.difficultyScore}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {keyword.isTrending ? (
                        <div className="flex items-center text-green-600">
                          <TrendingUp className="h-4 w-4 mr-1" />
                          <div>
                            <div className="text-sm font-semibold">
                              {keyword.trendingScore}
                            </div>
                            <div className="text-xs text-gray-500">
                              trending
                            </div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleOpenRelationsModal(keyword)}
                          className="text-purple-600 hover:text-purple-900 p-1 rounded hover:bg-purple-50 transition-colors"
                          title="Ver relaciones"
                        >
                          <Link className="h-4 w-4" />
                        </button>
                        <button
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                          title="Editar keyword"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
                          title="Eliminar keyword"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          {totalPages > 1 && (
            <div className="bg-white px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <button
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    Mostrando{" "}
                    <span className="font-medium">{startIndex + 1}</span> a{" "}
                    <span className="font-medium">
                      {Math.min(endIndex, sortedKeywords.length)}
                    </span>{" "}
                    de{" "}
                    <span className="font-medium">{sortedKeywords.length}</span>{" "}
                    resultados
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    <button
                      onClick={() =>
                        setCurrentPage(Math.max(1, currentPage - 1))
                      }
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Números de página */}
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }

                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                            currentPage === pageNum
                              ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                              : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() =>
                        setCurrentPage(Math.min(totalPages, currentPage + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          )}

          {filteredKeywords.length === 0 && (
            <div className="text-center py-12">
              <Tag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No se encontraron keywords
              </h3>
              <p className="text-gray-600 mb-4">
                Ajusta los filtros o importa nuevas keywords desde Excel
              </p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Importar Keywords
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal de Importación */}
      {showImportModal && importResult && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <FileSpreadsheet className="h-5 w-5 mr-2 text-green-600" />
                Resultado de Importación
              </h3>
              <button
                onClick={() => {
                  setShowImportModal(false);
                  setImportResult(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                {importResult.success ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                )}
                <span className="text-sm font-medium">
                  {importResult.success
                    ? "Importación exitosa"
                    : "Error en importación"}
                </span>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Keywords importadas:
                  </span>
                  <span className="text-sm font-medium">
                    {importResult.imported}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    Duplicados encontrados:
                  </span>
                  <span className="text-sm font-medium">
                    {importResult.duplicates}
                  </span>
                </div>
              </div>

              {importResult.errors.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-red-600 mb-2">
                    Errores:
                  </p>
                  <ul className="text-sm text-red-600 space-y-1">
                    {importResult.errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => {
                  setShowImportModal(false);
                  setImportResult(null);
                  loadKeywords(); // Recargar keywords
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Relaciones */}
      <KeywordRelationsModal
        isOpen={showRelationsModal}
        onClose={() => {
          setShowRelationsModal(false);
          setSelectedKeyword(null);
        }}
        keyword={selectedKeyword}
      />

      {/* Input oculto para importar archivos */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        onChange={handleImportExcel}
        className="hidden"
      />
    </div>
  );
}
