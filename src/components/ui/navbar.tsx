import { Bell } from "lucide-react";
import { UserMenu } from "./user-menu";

export function Navbar() {
  return (
    <header className="w-full bg-white h-[3.5rem] border-b border-gray-200 p-4 flex justify-between items-center">
      <div className="flex items-center">
        <button className="bg-white p-2 rounded-full hover:shadow-md transition-all mr-2 relative">
          <Bell size={16} className="text-gray-600" />
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <UserMenu />
      </div>
    </header>
  );
}
