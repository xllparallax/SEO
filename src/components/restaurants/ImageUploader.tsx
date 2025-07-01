import { useEffect, useState, useRef } from 'react';
import { Camera, X } from 'lucide-react';

type ImageUploaderProps = {
  label?: string;
  required?: boolean;
  accept?: string;
  onFileChange: (file: File | null) => void;
};

export default function ImageUploader({
  label = 'Subir imagen',
  required = false,
  accept = 'image/jpeg, image/png, image/jpg',
  onFileChange,
}: ImageUploaderProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    onFileChange(selectedFile);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setFile(null);
    setPreviewUrl(null);
    onFileChange(null);
    // Reset the input value
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return (
    <div className="mb-4">
      {/* Input oculto - solo uno en todo el componente */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
        required={required}
      />
      
      <label className="block text-xs text-gray-700 mb-2 dark:text-gray-500">
        {label} {required && '*'}
      </label>
      
      {!previewUrl ? (
        <div
          className="border border-gray-300 rounded-lg p-4 bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          onClick={triggerFileInput}
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
              <Camera className="w-5 h-5 text-gray-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-500">
                Seleccionar imagen
              </p>
              <p className="text-xs text-gray-500">
                JPG, PNG (opcional)
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg bg-white">
          <img
            src={previewUrl}
            alt="Vista previa"
            className="w-12 h-12 object-cover rounded-lg"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {file?.name}
            </p>
            <p className="text-xs text-gray-500">
              {file && (file.size / 1024 / 1024).toFixed(1)} MB
            </p>
          </div>
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={triggerFileInput}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium px-2 py-1"
            >
              Cambiar
            </button>
            <button
              type="button"
              onClick={removeImage}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}