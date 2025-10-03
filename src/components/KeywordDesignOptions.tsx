import {
  Tag,
  TrendingUp,
  Target,
  Zap,
  Star,
  Award,
  Hash,
  Search,
  Eye,
  BarChart3,
  Activity,
} from "lucide-react";

// Función para formatear números
const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

interface KeywordDisplayProps {
  keywordText: string;
  keywordVolume?: number;
}

// Opción 1: Diseño Elegante con Gradiente (Actual)
export function KeywordDisplayOption1({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-lg p-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-xs font-medium text-blue-900">
              {keywordText}
            </span>
          </div>
          {keywordVolume && (
            <div className="text-right">
              <div className="text-xs font-semibold text-blue-700">
                {formatNumber(keywordVolume)}
              </div>
              <div className="text-xs text-blue-500">búsquedas/mes</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Opción 2: Diseño Minimalista con Ícono
export function KeywordDisplayOption2({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="flex items-center space-x-2 bg-gray-50 rounded-md px-3 py-2">
        <Target className="h-3 w-3 text-gray-600" />
        <span className="text-xs font-medium text-gray-800 flex-1">
          {keywordText}
        </span>
        {keywordVolume && (
          <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-full border">
            {formatNumber(keywordVolume)}
          </span>
        )}
      </div>
    </div>
  );
}

// Opción 3: Diseño con Barra de Progreso
export function KeywordDisplayOption3({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  const getVolumeLevel = (volume?: number) => {
    if (!volume) return { level: 0, color: "bg-gray-300" };
    if (volume > 50000) return { level: 100, color: "bg-green-500" };
    if (volume > 25000) return { level: 75, color: "bg-yellow-500" };
    if (volume > 10000) return { level: 50, color: "bg-orange-500" };
    return { level: 25, color: "bg-red-500" };
  };

  const { level, color } = getVolumeLevel(keywordVolume);

  return (
    <div className="mb-3">
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-700">
            {keywordText}
          </span>
          {keywordVolume && (
            <span className="text-xs text-gray-500">
              {formatNumber(keywordVolume)}/mes
            </span>
          )}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full ${color}`}
            style={{ width: `${level}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

// Opción 4: Diseño Compacto con Trending
export function KeywordDisplayOption4({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
        <TrendingUp className="h-3 w-3" />
        <span className="text-xs font-medium">{keywordText}</span>
        {keywordVolume && (
          <span className="text-xs bg-blue-200 px-1.5 py-0.5 rounded-full">
            {formatNumber(keywordVolume)}
          </span>
        )}
      </div>
    </div>
  );
}

// Opción 5: Diseño Tipo Card Pequeño
export function KeywordDisplayOption5({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="bg-white border border-gray-200 rounded-md p-2 shadow-sm">
        <div className="flex items-center space-x-2 mb-1">
          <Zap className="h-3 w-3 text-yellow-500" />
          <span className="text-xs font-semibold text-gray-900">
            Keyword Target
          </span>
        </div>
        <div className="text-sm font-medium text-gray-800 mb-1">
          {keywordText}
        </div>
        {keywordVolume && (
          <div className="text-xs text-gray-500">
            {formatNumber(keywordVolume)} búsquedas mensuales
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 6: Diseño Horizontal Compacto
export function KeywordDisplayOption6({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg px-3 py-2">
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
          <span className="text-xs font-medium text-green-800">
            {keywordText}
          </span>
        </div>
        {keywordVolume && (
          <div className="flex items-center space-x-1">
            <span className="text-xs text-green-600">
              {formatNumber(keywordVolume)}
            </span>
            <span className="text-xs text-green-500">/mes</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 7: Diseño con Badge y Volumen Separado
export function KeywordDisplayOption7({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-1">
          <Tag className="h-3 w-3 text-purple-600" />
          <span className="text-xs font-medium text-purple-700 bg-purple-100 px-2 py-1 rounded-full">
            {keywordText}
          </span>
        </div>
        {keywordVolume && (
          <div className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
            Volumen: {formatNumber(keywordVolume)} búsquedas/mes
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 8: Diseño Ultra Minimalista
export function KeywordDisplayOption8({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="border-l-2 border-blue-500 pl-2">
        <div className="text-xs font-medium text-gray-800">{keywordText}</div>
        {keywordVolume && (
          <div className="text-xs text-gray-500">
            {formatNumber(keywordVolume)} búsquedas/mes
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 9: Diseño con Estrellas y Rating
export function KeywordDisplayOption9({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  const getStars = (volume?: number) => {
    if (!volume) return 0;
    if (volume > 50000) return 5;
    if (volume > 25000) return 4;
    if (volume > 10000) return 3;
    if (volume > 5000) return 2;
    return 1;
  };

  const stars = getStars(keywordVolume);

  return (
    <div className="mb-3">
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-2">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center space-x-2">
            <Hash className="h-3 w-3 text-yellow-600" />
            <span className="text-xs font-medium text-yellow-900">
              {keywordText}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-2.5 w-2.5 ${
                  i < stars ? "text-yellow-500 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
        {keywordVolume && (
          <div className="text-xs text-yellow-700">
            {formatNumber(keywordVolume)} búsquedas mensuales
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 10: Diseño Tipo Badge con Indicador de Potencia
export function KeywordDisplayOption10({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  const getPowerLevel = (volume?: number) => {
    if (!volume)
      return { level: "Baja", color: "bg-red-500", textColor: "text-red-600" };
    if (volume > 50000)
      return {
        level: "Alta",
        color: "bg-green-500",
        textColor: "text-green-600",
      };
    if (volume > 25000)
      return {
        level: "Media",
        color: "bg-yellow-500",
        textColor: "text-yellow-600",
      };
    return {
      level: "Baja",
      color: "bg-orange-500",
      textColor: "text-orange-600",
    };
  };

  const { level, color, textColor } = getPowerLevel(keywordVolume);

  return (
    <div className="mb-3">
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1 bg-gray-100 rounded-full px-2 py-1">
          <Search className="h-3 w-3 text-gray-600" />
          <span className="text-xs font-medium text-gray-800">
            {keywordText}
          </span>
        </div>
        <div
          className={`flex items-center space-x-1 ${textColor} bg-gray-50 rounded-full px-2 py-1`}
        >
          <div className={`w-2 h-2 rounded-full ${color}`}></div>
          <span className="text-xs font-medium">{level}</span>
        </div>
        {keywordVolume && (
          <span className="text-xs text-gray-500">
            {formatNumber(keywordVolume)}
          </span>
        )}
      </div>
    </div>
  );
}

// Opción 11: Diseño con Icono de Actividad
export function KeywordDisplayOption11({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-2">
        <div className="flex items-center space-x-2 mb-1">
          <Activity className="h-3 w-3 text-purple-600" />
          <span className="text-xs font-semibold text-purple-900">
            SEO Target
          </span>
        </div>
        <div className="text-sm font-medium text-purple-800 mb-1">
          {keywordText}
        </div>
        {keywordVolume && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-purple-600">
              {formatNumber(keywordVolume)} búsquedas
            </span>
            <div className="flex items-center space-x-1">
              <Eye className="h-3 w-3 text-purple-500" />
              <span className="text-xs text-purple-500">/mes</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 12: Diseño con Barra de Métricas
export function KeywordDisplayOption12({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="bg-white border border-gray-200 rounded-md p-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-3 w-3 text-indigo-600" />
            <span className="text-xs font-medium text-gray-800">
              {keywordText}
            </span>
          </div>
          {keywordVolume && (
            <span className="text-xs font-semibold text-indigo-600">
              {formatNumber(keywordVolume)}
            </span>
          )}
        </div>
        {keywordVolume && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Volumen</span>
              <span>{formatNumber(keywordVolume)}/mes</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div
                className="bg-indigo-500 h-1 rounded-full"
                style={{
                  width: `${Math.min((keywordVolume / 100000) * 100, 100)}%`,
                }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 13: Diseño con Medalla y Ranking
export function KeywordDisplayOption13({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  const getRank = (volume?: number) => {
    if (!volume)
      return { rank: "D", color: "bg-gray-500", textColor: "text-gray-600" };
    if (volume > 50000)
      return { rank: "S", color: "bg-red-500", textColor: "text-red-600" };
    if (volume > 25000)
      return { rank: "A", color: "bg-blue-500", textColor: "text-blue-600" };
    if (volume > 10000)
      return { rank: "B", color: "bg-green-500", textColor: "text-green-600" };
    return { rank: "C", color: "bg-yellow-500", textColor: "text-yellow-600" };
  };

  const { rank, color, textColor } = getRank(keywordVolume);

  return (
    <div className="mb-3">
      <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-2">
        <div
          className={`w-6 h-6 rounded-full ${color} flex items-center justify-center`}
        >
          <span className="text-xs font-bold text-white">{rank}</span>
        </div>
        <div className="flex-1">
          <div className="text-xs font-medium text-gray-800">{keywordText}</div>
          {keywordVolume && (
            <div className={`text-xs ${textColor}`}>
              Ranking {rank} - {formatNumber(keywordVolume)} búsquedas
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Opción 14: Diseño con Chip Moderno
export function KeywordDisplayOption14({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  return (
    <div className="mb-3">
      <div className="inline-flex items-center space-x-2">
        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium">
          {keywordText}
        </div>
        {keywordVolume && (
          <div className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
            {formatNumber(keywordVolume)}/mes
          </div>
        )}
      </div>
    </div>
  );
}

// Opción 15: Diseño con Indicador de Tendencia
export function KeywordDisplayOption15({
  keywordText,
  keywordVolume,
}: KeywordDisplayProps) {
  const getTrend = (volume?: number) => {
    if (!volume) return { trend: "stable", icon: "→", color: "text-gray-500" };
    if (volume > 50000)
      return { trend: "up", icon: "↗", color: "text-green-500" };
    if (volume > 25000)
      return { trend: "up", icon: "↗", color: "text-blue-500" };
    return { trend: "down", icon: "↘", color: "text-orange-500" };
  };

  const { icon, color } = getTrend(keywordVolume);

  return (
    <div className="mb-3">
      <div className="bg-white border border-gray-200 rounded-lg p-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-medium text-gray-800">
              {keywordText}
            </span>
            <span className={`text-sm ${color}`}>{icon}</span>
          </div>
          {keywordVolume && (
            <div className="text-right">
              <div className="text-xs font-semibold text-gray-700">
                {formatNumber(keywordVolume)}
              </div>
              <div className="text-xs text-gray-500">búsquedas</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
