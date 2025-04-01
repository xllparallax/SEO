import { ArrowLeft } from "lucide-react";

export function GoBackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-2 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
    >
      <ArrowLeft size={17} className="text-indigo-500" />
    </button>
  );
}
