import { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { LuDownload, LuUpload } from 'react-icons/lu';

interface MenuExcelUploaderProps {
  organizationId: string;
  organizationRestaurantMenuId: string;
  onSuccess: () => void;
}

const MenuExcelUploader: React.FC<MenuExcelUploaderProps> = ({ organizationId, organizationRestaurantMenuId, onSuccess }) => {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [result, setResult] = useState<{ message: string; result?: { categoriesCount: number; itemsCount: number } } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): boolean => {
    return file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    
    if (selectedFile && !validateFile(selectedFile)) {
      setError("El archivo debe ser un Excel (.xlsx o .xls)");
      return;
    }
    
    setFile(selectedFile);
    setError(null);
    setResult(null);
  };

  // Drag & Drop handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    const droppedFile = droppedFiles[0];

    if (droppedFile) {
      if (!validateFile(droppedFile)) {
        setError("El archivo debe ser un Excel (.xlsx o .xls)");
        return;
      }
      
      setFile(droppedFile);
      setError(null);
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Por favor selecciona un archivo Excel");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('excel', file);
      formData.append('organizationRestaurantMenuId', organizationRestaurantMenuId);

      const response = await axios.post(
        `${URL}/agents/upload/menu/excel`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setResult(response.data);

      // Si la carga fue exitosa, llamar a la función de éxito
      if (response.status === 201 && onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 2000); // Esperar 2 segundos para que el usuario vea el mensaje de éxito
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || 'Error al procesar el archivo');
      } else {
        setError('Error al procesar el archivo');
      }
    } finally {
      setLoading(false);
    }
  };

  const downloadTemplate = () => {
    window.open(`${URL}/agents/download/menu/excel/${organizationId}`, '_blank');
  };

  const resetFile = () => {
    setFile(null);
    setError(null);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <p className="text-sm text-gray-600 dark:text-white">
          Carga un archivo Excel con la estructura correcta para importar categorías y platos a tu menú.
          Descarga la plantilla para ver el formato requerido.
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={downloadTemplate}
          className="flex items-center self-start px-2.5 py-1 dark:bg-indigo-600 dark:text-gray-200"
          icon={<LuDownload size={16} className="mr-2" />}
        >
          Descargar plantilla
        </Button>
      </div>

      <div 
        className={`
          border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center transition-all duration-200
          ${isDragOver 
            ? 'border-blue-400 bg-blue-50 border-solid' 
            : file 
              ? 'border-green-400 bg-green-50' 
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('excel-file')?.click()}
      >
        <input
          type="file"
          id="excel-file"
          accept=".xlsx, .xls"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="text-center">
          <LuUpload 
            size={32} 
            className={`mx-auto mb-2 ${
              isDragOver ? 'text-blue-500' : file ? 'text-green-500' : 'text-gray-400'
            }`} 
          />
          
          {file ? (
            <div className="space-y-2">
              <p className="text-sm font-medium text-green-700">
                Archivo seleccionado: {file.name}
              </p>
              <p className="text-xs text-green-600">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <Button
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  resetFile();
                }}
                className="text-xs px-2.5 py-1 text-red-600 border-red-800 hover:text-white hover:bg-red-600 hover:border-red-700"
              >
                Eliminar archivo
              </Button>
            </div>
          ) : (
            <>
              <p className="text-sm font-medium dark:text-gray-400">
                {isDragOver 
                  ? 'Suelta el archivo aquí' 
                  : 'Arrastra tu archivo Excel aquí o haz clic para seleccionar'
                }
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Solo archivos Excel (.xlsx, .xls)
              </p>
            </>
          )}
        </div>

        {!file && (
          <label
            htmlFor="excel-file"
            className="mt-4 inline-flex items-center px-2.5 py-1 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 cursor-pointer"
            onClick={(e) => e.stopPropagation()}
          >
            Seleccionar archivo
          </label>
        )}
      </div>

      <Button
        className="w-full"
        disabled={loading || !file}
        onClick={handleUpload}
        icon={loading ? null : <LuUpload size={16} className="mr-2" />}
      >
        {loading ? 'Procesando...' : 'Cargar menú'}
      </Button>

      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded-md text-sm border border-red-200">
          <p className="font-medium">Error</p>
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="p-3 bg-green-50 text-green-700 rounded-md text-sm border border-green-200">
          <p className="font-medium">Menú cargado correctamente</p>
        </div>
      )}
    </div>
  );
};

export default MenuExcelUploader;