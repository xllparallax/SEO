import { useEffect, useState } from 'react';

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    onFileChange(selectedFile);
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
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && '*'}
      </label>
      <input
        type="file"
        accept={accept}
        onChange={handleChange}
        className="w-full p-2 border border-gray-300 rounded-md"
        required={required}
      />

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Vista previa"
          className="w-full mt-2 rounded-md max-h-48 object-cover border border-gray-300"
        />
      )}
    </div>
  );
}