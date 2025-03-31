import { Menu, Sparkles } from "lucide-react";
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
  // const [credits, setCredits] = useState(120);

  const handleLogout = () => {
    console.log("Logging out...");
  };

  // const handleRecharge = (amount = 0) => {
  //   if (amount > 0) {
  //     setCredits((prev) => prev + amount);
  //     // setShowModal(false);
  //   } else {
  //     // setShowModal(true);
  //   }
  // };

  return (
    <header className="w-full fixed top-0 bg-white px-4 z-50 shadow-md border-gray-200">
      <nav className="mx-auto flex items-center justify-between relative">
        <>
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

          {/* <div className="w-full max-w-4xl border-yellow-300 rounded-lg flex justify-center items-center">
          <Bell className="text-yellow-600 w-6 h-6 mr-3" />
          <p className="text-sm text-yellow-800 font-medium">
            Tu prueba gratuita está por finalizar.{" "}
            <Link to="/pricing" className="underline text-yellow-700">
              Actualiza ahora
            </Link>
          </p>
        </div> */}

          <div className="flex items-center gap-5 min-w-0 flex-1 justify-end">
            <div className="flex items-center bg-gray-50 rounded-full px-3 py-1.5 border border-gray-100">
              <span className="text-amber-600 mr-1.5 text-xs">🪙</span>
              <span className="text-gray-700 text-xs font-medium">120</span>
              <span className="text-blue-500 text-xs font-medium ml-2 hover:underline cursor-pointer">
                + Recargar
              </span>
            </div>
            {/* <button className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-lg text-sm font-medium hover:from-indigo-700 hover:to-violet-700 transition-colors">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mejorar Plan</span>
          </button> */}
            <NewUnifiedMenu
              organizations={organizations}
              currentOrganization={currentOrganization}
              onSelectOrganization={setCurrentOrganization}
              user={user}
              onLogout={handleLogout}
            />
          </div>
        </>
      </nav>
    </header>
  );
}
