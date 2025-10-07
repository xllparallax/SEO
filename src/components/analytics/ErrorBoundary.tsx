import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorBoundaryProps {
  error: string | null;
  onRetry?: () => void;
}

export default function ErrorBoundary({ error, onRetry }: ErrorBoundaryProps) {
  if (!error) return null;

  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="text-red-500 mb-4">
          <AlertCircle className="h-12 w-12 mx-auto" />
        </div>
        <p className="text-gray-500 mb-4">Error al cargar las analíticas</p>
        <p className="text-sm text-gray-400 mb-4">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 mx-auto"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Reintentar
          </button>
        )}
      </div>
    </div>
  );
}
