import { Menu } from "lucide-react";
import { Logo } from "../logo";
import { Button } from "../ui/button";
import { useState } from "react";
import { NewUnifiedMenu } from "../user";

const organizations = [
  { id: 1, name: "Organización 1" },
  { id: 2, name: "Olimpica" },
  { id: 3, name: "Organización 3" },
];

const user = {
  name: "John Doe",
  image:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
};

export function Navbar() {
  const [currentOrganization, setCurrentOrganization] = useState(null);

  const handleLogout = () => {
    console.log("Logging out...");
  };

  return (
    <header className="w-full bg-white px-4 border-b border-gray-200">
      <nav className="mx-auto flex items-center justify-between relative">
        <div className="flex items-center gap-5 min-w-0 flex-1">
          <button
            className="text-gray-400 cursor-pointer"
            aria-label="Abrir menú"
          >
            <Menu size={20} />
          </button>

          <Button
            as="link"
            to="/"
            variant="outline"
            className="flex items-center gap-2 border-none hover:bg-transparent"
          >
            <Logo />
          </Button>
        </div>

        <div className="flex items-center gap-5 min-w-0 flex-1 justify-end">
          <div className="flex items-center bg-gray-50 rounded-full px-3 py-1.5 border border-gray-100">
            <span className="text-amber-600 mr-1.5 text-xs">🪙</span>
            <span className="text-gray-700 text-xs font-medium">120</span>
            <span className="text-blue-500 text-xs font-medium ml-2 hover:underline cursor-pointer">
              + Recargar
            </span>
          </div>

          <NewUnifiedMenu
            organizations={organizations}
            currentOrganization={currentOrganization}
            onSelectOrganization={setCurrentOrganization}
            user={user}
            onLogout={handleLogout}
          />
        </div>
      </nav>
    </header>
  );
}
