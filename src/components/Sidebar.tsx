import { NavLink } from "react-router-dom";
import { BarChart, Settings, Package, Tag, FileText } from "lucide-react";

export function Sidebar() {
  return (
    <div className="py-4">
      <div className="px-3 mb-6">
        <div className="text-xs uppercase text-gray-dark font-medium py-2 pl-3">
          Principal
        </div>
        <nav>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center px-3 py-2 rounded-md text-sm mb-1
               ${
                 isActive
                   ? "bg-primary/10 text-primary font-medium"
                   : "text-gray-700 hover:bg-gray-light"
               }`
            }
          >
            <BarChart size={16} className="mr-3" />
            Analíticas
          </NavLink>
        </nav>
      </div>

      <div className="px-3 mb-6">
        <div className="text-xs uppercase text-gray-dark font-medium py-2 pl-3">
          Gestión de Posts
        </div>
        <nav>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              `flex items-center px-3 py-2 rounded-md text-sm mb-1
               ${
                 isActive
                   ? "bg-primary/10 text-primary font-medium"
                   : "text-gray-700 hover:bg-gray-light"
               }`
            }
          >
            <FileText size={16} className="mr-3" />
            Posts
          </NavLink>
        </nav>
      </div>

      <div className="px-3 mb-6">
        <div className="text-xs uppercase text-gray-dark font-medium py-2 pl-3">
          E-commerce
        </div>
        <nav>
          <NavLink
            to="/categorias"
            className={({ isActive }) =>
              `flex items-center px-3 py-2 rounded-md text-sm mb-1
               ${
                 isActive
                   ? "bg-primary/10 text-primary font-medium"
                   : "text-gray-700 hover:bg-gray-light"
               }`
            }
          >
            <Tag size={16} className="mr-3" />
            Categorías
          </NavLink>
          <NavLink
            to="/productos"
            className={({ isActive }) =>
              `flex items-center px-3 py-2 rounded-md text-sm mb-1
               ${
                 isActive
                   ? "bg-primary/10 text-primary font-medium"
                   : "text-gray-700 hover:bg-gray-light"
               }`
            }
          >
            <Package size={16} className="mr-3" />
            Productos
          </NavLink>
        </nav>
      </div>

      {/* <div className="px-3 mb-6">
        <div className="text-xs uppercase text-gray-dark font-medium py-2 pl-3">
          Servicios
        </div>
        <nav>
          <div className="border-l-2 border-primary/20 ml-3 pl-2">
            <NavLink
              to="/posts"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-sm mb-1
                ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-gray-700 hover:bg-gray-light"
                }`
              }
            >
              <FileText size={16} className="mr-3" />
              Contenido Enriquecido
            </NavLink>
            <NavLink
              to="/generador"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-sm mb-1
                ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-gray-700 hover:bg-gray-light"
                }`
              }
            >
              <Layers size={16} className="mr-3" />
              Generar Contenido
            </NavLink>
            <NavLink
              to="/plantillas"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-sm mb-1
                ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-gray-700 hover:bg-gray-light"
                }`
              }
            >
              <Edit3 size={16} className="mr-3" />
              Gestión Plantillas
            </NavLink>
            <NavLink
              to="/biblioteca"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-sm mb-1
                ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-gray-700 hover:bg-gray-light"
                }`
              }
            >
              <Library size={16} className="mr-3" />
              Biblioteca Plantillas
            </NavLink>
          </div>
          <NavLink
            to="/integraciones"
            className={({ isActive }) =>
              `flex items-center px-3 py-2 rounded-md text-sm mb-1
              ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-700 hover:bg-gray-light"
              }`
            }
          >
            <Code size={16} className="mr-3" />
            Integraciones API
          </NavLink>
        </nav>
      </div> */}

      <div className="px-3">
        <div className="text-xs uppercase text-gray-dark font-medium py-2 pl-3">
          Sistema
        </div>
        <nav>
          <NavLink
            to="/configuracion"
            className={({ isActive }) =>
              `flex items-center px-3 py-2 rounded-md text-sm mb-1
              ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-700 hover:bg-gray-light"
              }`
            }
          >
            <Settings size={16} className="mr-3" />
            Configuración
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
