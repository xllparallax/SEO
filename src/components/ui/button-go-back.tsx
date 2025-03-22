import { ArrowLeft } from "lucide-react";

export function GoBackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mr-4 p-2 rounded-full hover:bg-gray-100 cursor-pointer"
    >
      <ArrowLeft size={20} />
    </button>
  );
}
