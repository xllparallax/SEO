import { ArrowLeft } from "lucide-react";

export function GoBackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-2 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
    >
      <ArrowLeft className="w-5 h-5 text-gray-600" />
    </button>
  );
}
