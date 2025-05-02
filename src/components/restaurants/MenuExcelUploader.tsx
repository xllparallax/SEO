import { useState } from 'react';
import axios from 'axios';
import { Button } from '../ui/button';
import { LuDownload, LuUpload } from 'react-icons/lu';

interface MenuExcelUploaderProps {
  organizationId: string;
  organizationRestaurantMenuId: string;
  onSuccess: () => void;
}

// interface 

const MenuExcelUploader: React.FC<MenuExcelUploaderProps> = ({ organizationId, organizationRestaurantMenuId, onSuccess }) => {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ message: string; result?: { categoriesCount: number; itemsCount: number } } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setError(null);
    setResult(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Por favor selecciona un archivo Excel");
      return;
    }

    // Validar que sea un archivo Excel
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setError("El archivo debe ser un Excel (.xlsx o .xls)");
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <p className="text-sm text-gray-600">
          Carga un archivo Excel con la estructura correcta para importar categorías y platos a tu menú.
          Descarga la plantilla para ver el formato requerido.
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={downloadTemplate}
          className="flex items-center self-start"
          icon={<LuDownload size={16} className="mr-2" />}
        >
          Descargar plantilla
        </Button>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center">
        <input
          type="file"
          id="excel-file"
          accept=".xlsx, .xls"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="text-center">
          <LuUpload size={32} className="mx-auto text-gray-400 mb-2" />
          <p className="text-sm font-medium">
            {file ? file.name : 'Arrastra tu archivo Excel aquí o haz clic para seleccionar'}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Solo archivos Excel (.xlsx, .xls)
          </p>
        </div>

        <label
          htmlFor="excel-file"
          className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 cursor-pointer"
        >
          Seleccionar archivo
        </label>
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

      {/* {result && (
        <div className="p-3 bg-green-50 text-green-700 rounded-md text-sm border border-green-200">
          <p className="font-medium">{result.message}</p>
          <p>Categorías cargadas: {result.result?.categoriesCount || 0}</p>
          <p>Platos cargados: {result.result?.itemsCount || 0}</p>
        </div>
      )} */}
      <div className="p-3 bg-green-50 text-green-700 rounded-md text-sm border border-green-200">
        <p className="font-medium">Menú cargado correctamente</p>
      </div>
    </div>
  );
};

export default MenuExcelUploader;