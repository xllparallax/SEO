import type { QueryAnalysis } from "../../types/analytics";

interface QueriesAnalysisTableProps {
  queries: QueryAnalysis[];
  title: string;
  showIntent?: boolean;
}

export default function QueriesAnalysisTable({
  queries,
  title,
  showIntent = false,
}: QueriesAnalysisTableProps) {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const formatCtr = (ctr: number): string => {
    return `${Number(ctr).toFixed(1)}%`;
  };

  const formatPosition = (position: number): string => {
    return Number(position).toFixed(1);
  };

  const getIntentLabel = (intent?: string) => {
    switch (intent) {
      case "informational":
        return "Informativo";
      case "transactional":
        return "Transaccional";
      case "navigational":
        return "Navegacional";
      default:
        return "-";
    }
  };

  const getIntentColor = (intent?: string) => {
    switch (intent) {
      case "informational":
        return "bg-blue-100 text-blue-800";
      case "transactional":
        return "bg-green-100 text-green-800";
      case "navigational":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Consulta
              </th>
              {showIntent && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Intención
                </th>
              )}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Clicks
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Impresiones
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                CTR
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Posición
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {queries.map((query, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full mr-3">
                      {index + 1}
                    </span>
                    <p className="text-sm font-medium text-gray-900">
                      {query.query}
                    </p>
                  </div>
                </td>
                {showIntent && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getIntentColor(
                        query.intent
                      )}`}
                    >
                      {getIntentLabel(query.intent)}
                    </span>
                  </td>
                )}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">
                    {formatNumber(query.clicks)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">
                    {formatNumber(query.impressions)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">
                    {formatCtr(query.ctr)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">
                    #{formatPosition(query.position)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {queries.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No hay datos disponibles</p>
        </div>
      )}
    </div>
  );
}
