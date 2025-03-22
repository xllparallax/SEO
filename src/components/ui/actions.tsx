import { Eye, Edit, Trash2 } from "lucide-react";

interface ActionButtonProps {
  onClick?: () => void;
  className?: string;
}

export const ViewButton = ({ onClick, className }: ActionButtonProps) => (
  <button
    onClick={onClick}
    className={`p-1 text-gray-500 hover:text-indigo-600 cursor-pointer ${className}`}
  >
    <Eye size={16} />
  </button>
);

export const EditButton = ({ onClick, className }: ActionButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`p-1 text-gray-500 hover:text-indigo-600 cursor-pointer ${className}`}
    >
      <Edit size={16} />
    </button>
  );
};

export const DeleteButton = ({ onClick, className }: ActionButtonProps) => (
  <button
    onClick={onClick}
    className={`p-1 text-gray-500 hover:text-red-600 cursor-pointer ${className}`}
  >
    <Trash2 size={16} />
  </button>
);
