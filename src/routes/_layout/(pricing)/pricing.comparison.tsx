import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Filter,
  Search,
  FileDown,
  ClipboardList,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export const Route = createFileRoute("/_layout/(pricing)/pricing/comparison")({
  component: PricinComparisionPage,
});

// Categorías de ejemplo
const CATEGORIAS = [
  { id: "todos", nombre: "Todas" },
  { id: "electronica", nombre: "Electrónica" },
  { id: "hogar", nombre: "Hogar" },
  { id: "ropa", nombre: "Ropa" },
  { id: "alimentos", nombre: "Alimentos" },
  { id: "juguetes", nombre: "Juguetes" },
];

// Filtros dinámicos por categoría
const FILTROS_POR_CATEGORIA = {
  electronica: [
    {
      id: "marca",
      nombre: "Marcas",
      opciones: [
        "Samsung",
        "Apple",
        "Sony",
        "LG",
        "Xiaomi",
        "Huawei",
        "Motorola",
        "HP",
        "Dell",
      ],
      expandible: true,
    },
    {
      id: "tipo",
      nombre: "Tipo de producto",
      opciones: [
        "TV",
        "Móvil",
        "Laptop",
        "Audio",
        "Tablets",
        "Accesorios",
        "Gaming",
      ],
      expandible: true,
    },
    {
      id: "condicion",
      nombre: "Condición",
      opciones: ["Nuevo", "Renovado", "Usado"],
      expandible: false,
    },
  ],
  hogar: [
    {
      id: "habitacion",
      nombre: "Habitación",
      opciones: ["Cocina", "Dormitorio", "Baño", "Salón", "Oficina", "Jardín"],
      expandible: true,
    },
    {
      id: "material",
      nombre: "Material",
      opciones: ["Madera", "Metal", "Vidrio", "Plástico", "Cerámica", "Textil"],
      expandible: true,
    },
    {
      id: "condicion",
      nombre: "Condición",
      opciones: ["Nuevo", "Renovado", "Usado"],
      expandible: false,
    },
  ],
  ropa: [
    {
      id: "talla",
      nombre: "Talla",
      opciones: ["XS", "S", "M", "L", "XL", "XXL"],
      expandible: false,
    },
    {
      id: "genero",
      nombre: "Género",
      opciones: ["Hombre", "Mujer", "Unisex", "Niños", "Niñas"],
      expandible: true,
    },
    {
      id: "condicion",
      nombre: "Condición",
      opciones: ["Nuevo", "Usado"],
      expandible: false,
    },
  ],
  alimentos: [
    {
      id: "tipo",
      nombre: "Tipo",
      opciones: ["Fresco", "Congelado", "Enlatado", "Deshidratado", "Bebidas"],
      expandible: true,
    },
    {
      id: "dieta",
      nombre: "Dieta",
      opciones: [
        "Vegano",
        "Sin Gluten",
        "Orgánico",
        "Bajo en azúcar",
        "Keto",
        "Sin lactosa",
      ],
      expandible: true,
    },
  ],
  juguetes: [
    {
      id: "edad",
      nombre: "Edad recomendada",
      opciones: ["0-2 años", "3-5 años", "6-8 años", "9+ años"],
      expandible: false,
    },
    {
      id: "tipo",
      nombre: "Tipo de juguete",
      opciones: [
        "Educativo",
        "Deportivo",
        "Construcción",
        "Muñecos",
        "Vehículos",
        "Exterior",
      ],
      expandible: true,
    },
  ],
};

// Marcas por categoría
const MARCAS_POR_CATEGORIA = {
  todos: [
    "Samsung",
    "Apple",
    "Sony",
    "LG",
    "ASUS",
    "MSI",
    "Logitech G",
    "Razer",
    "FIFINE",
    "Womier",
  ],
  electronica: [
    "Samsung",
    "Apple",
    "Sony",
    "LG",
    "ASUS",
    "MSI",
    "Logitech G",
    "Razer",
    "FIFINE",
    "Womier",
  ],
  hogar: [
    "IKEA",
    "Home Center",
    "Oster",
    "Black & Decker",
    "Whirlpool",
    "Samsung",
    "LG",
    "Mabe",
  ],
  ropa: [
    "Adidas",
    "Nike",
    "H&M",
    "Zara",
    "Levi's",
    "Lacoste",
    "Tommy Hilfiger",
  ],
  alimentos: ["Alpina", "Nestlé", "Alquería", "Bimbo", "Colombina", "Zenú"],
  juguetes: [
    "LEGO",
    "Mattel",
    "Hasbro",
    "Fisher-Price",
    "Disney",
    "Hot Wheels",
  ],
};

// Productos de ejemplo
const PRODUCTOS = [
  {
    id: 1,
    nombre: "Smart TV Samsung 50 Pulgadas UHD 4K",
    descripcion: "Samsung - Crystal UHD TU7000",
    precio: 1799900,
    categoria: "electronica",
    marca: "Samsung",
    tipo: "TV",
    condicion: "Nuevo",
    marketplaces: ["Olimpica", "Mercado Libre", "Alkosto"],
    caracteristicas: "No disponible",
    detalles: [
      "Resolución: 4K UHD",
      "Sistema Operativo: Tizen",
      "Conectividad: WiFi, Bluetooth, HDMI, USB",
    ],
    vendedores: ["Samsung Colombia", "Alkosto"],
    imagen:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1050&q=80",
  },
  {
    id: 2,
    nombre: "Nevera Samsung Side by Side",
    descripcion: "Samsung - RS27T5000S9",
    precio: 3999900,
    categoria: "hogar",
    marca: "Samsung",
    habitacion: "Cocina",
    material: "Metal",
    condicion: "Nuevo",
    marketplaces: ["Olimpica", "Mercado Libre", "Alkosto"],
    caracteristicas:
      "Capacidad: 27 pies cúbicos\nDispensador: Agua y hielo\n+ 2 más",
    detalles: [
      "Capacidad: 27 pies cúbicos",
      "Dispensador: Agua y hielo",
      "Tecnología: No Frost",
      "Eficiencia energética: A++",
    ],
    vendedores: ["Samsung Colombia", "Olimpica"],
    imagen:
      "https://images.unsplash.com/photo-1584568499731-9bc53bfbaee0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1050&q=80",
  },
  {
    id: 3,
    nombre: "iPhone 13 Pro Max",
    descripcion: "Apple - 13 Pro Max",
    precio: 4899900,
    categoria: "alimentos",
    marca: "Apple",
    tipo: "Móvil",
    condicion: "Nuevo",
    marketplaces: ["Olimpica", "Mercado Libre", "Alkosto"],
    caracteristicas: "Memoria RAM: 6GB\nAlmacenamiento: 256GB\n+ 2 más",
    detalles: [
      "Memoria RAM: 6GB",
      "Almacenamiento: 256GB",
      "Pantalla: 6.1 pulgadas Super Retina XDR",
      "Cámara: 48MP Triple",
      "Procesador: A15 Bionic",
    ],
    vendedores: ["iShop Colombia", "Apple Store"],
    imagen:
      "https://images.unsplash.com/photo-1632661674596-618d370b532d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=928&q=80",
  },
  {
    id: 4,
    nombre: "Lavadora Whirlpool Carga Frontal",
    descripcion: "Whirlpool - WFW5620HW",
    precio: 2099900,
    categoria: "hogar",
    marca: "Whirlpool",
    habitacion: "Lavadero",
    material: "Metal",
    condicion: "Nuevo",
    marketplaces: ["Olimpica", "Mercado Libre", "Alkosto"],
    caracteristicas: "No disponible",
    detalles: [
      "Capacidad: 20 kg",
      "Tipo: Carga frontal",
      "Eficiencia: A+++",
      "Funciones: Multiple",
    ],
    vendedores: ["Whirlpool Colombia", "Alkosto"],
    imagen:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80",
  },
  {
    id: 5,
    nombre: "MacBook Pro 16 pulgadas",
    descripcion: "Apple - MacBook Pro 16",
    precio: 8799900,
    categoria: "alimentos",
    marca: "Apple",
    tipo: "Laptop",
    condicion: "Nuevo",
    marketplaces: ["Olimpica", "Mercado Libre", "Alkosto"],
    caracteristicas: "No disponible",
    detalles: [
      "Procesador: M1 Pro",
      "RAM: 16GB",
      "SSD: 512GB",
      'Pantalla: 16" Retina XDR',
    ],
    vendedores: ["Apple Store", "Alkosto"],
    imagen:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1626&q=80",
  },
];

// Vendedores
const VENDEDORES = [
  "Amazon Export Sales LLC",
  "OFFbb",
  "Samsung Colombia",
  "Alkosto",
  "iShop Colombia",
  "Apple Store",
  "MSI Colombia",
  "Olimpica",
  "Whirlpool Colombia",
];

function PricinComparisionPage() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("todos");
  const [filtrosEspecificos, setFiltrosEspecificos] = useState<any[]>([]);
  const [filtroPrecioMin, setFiltroPrecioMin] = useState("");
  const [filtroPrecioMax, setFiltroPrecioMax] = useState("");
  const [filtroMarketplace, setFiltroMarketplace] = useState("todos");
  const [filtroStock, setFiltroStock] = useState(false);
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");
  const [productosVisibles, setProductosVisibles] = useState(PRODUCTOS);

  // Estados para filtros tipo checkbox (múltiples selecciones)
  const [marcasSeleccionadas, setMarcasSeleccionadas] = useState<string[]>([]);
  const [vendedoresSeleccionados, setVendedoresSeleccionados] = useState<
    string[]
  >([]);
  const [valoresFiltrosEspecificos, setValoresFiltrosEspecificos] = useState<
    Record<string, string[]>
  >({});

  // Estados para expandir/colapsar secciones
  const [seccionesExpandidas, setSeccionesExpandidas] = useState<
    Record<string, boolean>
  >({
    marcas: true,
    vendedores: true,
  });

  // Actualizar filtros específicos cuando cambia la categoría
  useEffect(() => {
    if (
      categoriaSeleccionada !== "todos" &&
      FILTROS_POR_CATEGORIA[
        categoriaSeleccionada as keyof typeof FILTROS_POR_CATEGORIA
      ]
    ) {
      setFiltrosEspecificos(
        FILTROS_POR_CATEGORIA[
          categoriaSeleccionada as keyof typeof FILTROS_POR_CATEGORIA
        ]
      );
      // Inicializar estados de expansión para los nuevos filtros
      const nuevasSeccionesExpandidas = { ...seccionesExpandidas };
      FILTROS_POR_CATEGORIA[
        categoriaSeleccionada as keyof typeof FILTROS_POR_CATEGORIA
      ].forEach((filtro) => {
        nuevasSeccionesExpandidas[filtro.id] = true;
      });
      setSeccionesExpandidas(nuevasSeccionesExpandidas);

      // Reiniciar valores de filtros específicos
      setValoresFiltrosEspecificos({});
      setMarcasSeleccionadas([]);
    } else {
      setFiltrosEspecificos([]);
      setValoresFiltrosEspecificos({});
      setMarcasSeleccionadas([]);
    }
  }, [categoriaSeleccionada]);

  // Filtrar productos según los criterios seleccionados
  useEffect(() => {
    let productosFiltrados = PRODUCTOS.filter((producto) => {
      // Filtrar por categoría
      if (
        categoriaSeleccionada !== "todos" &&
        producto.categoria !== categoriaSeleccionada
      ) {
        return false;
      }

      // Filtrar por precio
      const precioMin = filtroPrecioMin ? parseFloat(filtroPrecioMin) : 0;
      const precioMax = filtroPrecioMax
        ? parseFloat(filtroPrecioMax)
        : Infinity;

      if (producto.precio < precioMin || producto.precio > precioMax) {
        return false;
      }

      // Filtrar por marcas seleccionadas
      if (
        marcasSeleccionadas.length > 0 &&
        !marcasSeleccionadas.includes(producto.marca)
      ) {
        return false;
      }

      // Filtrar por vendedores
      if (
        vendedoresSeleccionados.length > 0 &&
        !producto.vendedores.some((v) => vendedoresSeleccionados.includes(v))
      ) {
        return false;
      }

      // Filtrar por valores específicos de categoría
      for (const filtroId in valoresFiltrosEspecificos) {
        const valoresSeleccionados = valoresFiltrosEspecificos[filtroId];
        if (valoresSeleccionados.length > 0) {
          // @ts-ignore
          if (!valoresSeleccionados.includes(producto[filtroId])) {
            return false;
          }
        }
      }

      return true;
    });

    setProductosVisibles(productosFiltrados);
  }, [
    categoriaSeleccionada,
    filtroPrecioMin,
    filtroPrecioMax,
    marcasSeleccionadas,
    vendedoresSeleccionados,
    valoresFiltrosEspecificos,
  ]);

  // Manejar cambio en filtro específico (checkbox)
  const handleFiltroEspecificoChange = (
    filtroId: string,
    valor: string,
    checked: boolean
  ) => {
    setValoresFiltrosEspecificos((prev) => {
      const valoresActuales = prev[filtroId] || [];
      if (checked) {
        return {
          ...prev,
          [filtroId]: [...valoresActuales, valor],
        };
      } else {
        return {
          ...prev,
          [filtroId]: valoresActuales.filter((v) => v !== valor),
        };
      }
    });
  };

  // Manejar selección de marca
  const handleMarcaChange = (marca: string, checked: boolean) => {
    if (checked) {
      setMarcasSeleccionadas((prev) => [...prev, marca]);
    } else {
      setMarcasSeleccionadas((prev) => prev.filter((m) => m !== marca));
    }
  };

  // Manejar selección de vendedor
  const handleVendedorChange = (vendedor: string, checked: boolean) => {
    if (checked) {
      setVendedoresSeleccionados((prev) => [...prev, vendedor]);
    } else {
      setVendedoresSeleccionados((prev) => prev.filter((v) => v !== vendedor));
    }
  };

  // Alternar expansión de sección
  const toggleSeccion = (seccionId: string) => {
    setSeccionesExpandidas((prev) => ({
      ...prev,
      [seccionId]: !prev[seccionId],
    }));
  };

  return (
    <div className="flex space-x-8 p-6">
      {/* Filtros en sidebar */}
      <div className="w-72 shrink-0">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6 sticky top-24">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center">
              <Filter className="mr-2.5 h-5 w-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-gray-800">Filtros</h2>
            </div>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Limpiar filtros
            </button>
          </div>

          {/* Filtro principal: Categoría */}
          <div className="mb-7">
            <h3 className="font-medium text-gray-800 mb-3">Categoría</h3>
            <select
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
              value={categoriaSeleccionada}
              onChange={(e) => setCategoriaSeleccionada(e.target.value)}
            >
              {CATEGORIAS.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-7">
            {/* Marcas */}
            <div className="border-t pt-5">
              <div
                className="flex justify-between items-center cursor-pointer mb-3"
                onClick={() => toggleSeccion("marcas")}
              >
                <h3 className="font-semibold text-gray-800">Marcas</h3>
                {seccionesExpandidas.marcas ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </div>
              {seccionesExpandidas.marcas && (
                <div className="space-y-2.5">
                  {MARCAS_POR_CATEGORIA[
                    categoriaSeleccionada as keyof typeof MARCAS_POR_CATEGORIA
                  ]
                    ? MARCAS_POR_CATEGORIA[
                        categoriaSeleccionada as keyof typeof MARCAS_POR_CATEGORIA
                      ]
                        .slice(0, 7)
                        .map((marca) => (
                          <div key={marca} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`marca-${marca}`}
                              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                              checked={marcasSeleccionadas.includes(marca)}
                              onChange={(e) =>
                                handleMarcaChange(marca, e.target.checked)
                              }
                            />
                            <label
                              htmlFor={`marca-${marca}`}
                              className="ml-2.5 block text-sm text-gray-700"
                            >
                              {marca}
                            </label>
                          </div>
                        ))
                    : MARCAS_POR_CATEGORIA.todos.slice(0, 7).map((marca) => (
                        <div key={marca} className="flex items-center">
                          <input
                            type="checkbox"
                            id={`marca-${marca}`}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            checked={marcasSeleccionadas.includes(marca)}
                            onChange={(e) =>
                              handleMarcaChange(marca, e.target.checked)
                            }
                          />
                          <label
                            htmlFor={`marca-${marca}`}
                            className="ml-2.5 block text-sm text-gray-700"
                          >
                            {marca}
                          </label>
                        </div>
                      ))}
                  {((categoriaSeleccionada !== "todos" &&
                    MARCAS_POR_CATEGORIA[
                      categoriaSeleccionada as keyof typeof MARCAS_POR_CATEGORIA
                    ] &&
                    MARCAS_POR_CATEGORIA[
                      categoriaSeleccionada as keyof typeof MARCAS_POR_CATEGORIA
                    ].length > 7) ||
                    (categoriaSeleccionada === "todos" &&
                      MARCAS_POR_CATEGORIA.todos.length > 7)) && (
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center mt-2">
                      Ver más <ChevronDown className="ml-1 h-3 w-3" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Filtros específicos basados en la categoría seleccionada */}
            {filtrosEspecificos.map((filtro) => (
              <div key={filtro.id} className="border-t pt-5">
                <div
                  className="flex justify-between items-center cursor-pointer mb-3"
                  onClick={() => toggleSeccion(filtro.id)}
                >
                  <h3 className="font-semibold text-gray-800">
                    {filtro.nombre}
                  </h3>
                  {seccionesExpandidas[filtro.id] ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </div>
                {seccionesExpandidas[filtro.id] && (
                  <div className="space-y-2.5">
                    {filtro.opciones
                      .slice(0, filtro.expandible ? 5 : filtro.opciones.length)
                      .map((opcion: string) => (
                        <div key={opcion} className="flex items-center">
                          <input
                            type="checkbox"
                            id={`${filtro.id}-${opcion}`}
                            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            checked={(
                              valoresFiltrosEspecificos[filtro.id] || []
                            ).includes(opcion)}
                            onChange={(e) =>
                              handleFiltroEspecificoChange(
                                filtro.id,
                                opcion,
                                e.target.checked
                              )
                            }
                          />
                          <label
                            htmlFor={`${filtro.id}-${opcion}`}
                            className="ml-2.5 block text-sm text-gray-700"
                          >
                            {opcion}
                          </label>
                        </div>
                      ))}
                    {filtro.expandible && filtro.opciones.length > 5 && (
                      <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center mt-2">
                        Ver más <ChevronDown className="ml-1 h-3 w-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Rango de precios */}
            <div className="border-t pt-5">
              <h3 className="font-semibold text-gray-800 mb-3">
                Rango de precios
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
                    value={filtroPrecioMin}
                    onChange={(e) => setFiltroPrecioMin(e.target.value)}
                  />
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
                    value={filtroPrecioMax}
                    onChange={(e) => setFiltroPrecioMax(e.target.value)}
                  />
                </div>
              </div>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition duration-200 text-sm font-medium">
                Aplicar
              </button>
            </div>

            {/* Vendedores */}
            <div className="border-t pt-5">
              <div
                className="flex justify-between items-center cursor-pointer mb-3"
                onClick={() => toggleSeccion("vendedores")}
              >
                <h3 className="font-semibold text-gray-800">Vendedor</h3>
                {seccionesExpandidas.vendedores ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </div>
              {seccionesExpandidas.vendedores && (
                <div className="space-y-2.5">
                  {VENDEDORES.slice(0, 5).map((vendedor) => (
                    <div key={vendedor} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`vendedor-${vendedor}`}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                        checked={vendedoresSeleccionados.includes(vendedor)}
                        onChange={(e) =>
                          handleVendedorChange(vendedor, e.target.checked)
                        }
                      />
                      <label
                        htmlFor={`vendedor-${vendedor}`}
                        className="ml-2.5 block text-sm text-gray-700"
                      >
                        {vendedor}
                      </label>
                    </div>
                  ))}
                  {VENDEDORES.length > 5 && (
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center mt-2">
                      Ver más <ChevronDown className="ml-1 h-3 w-3" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Stock */}
            <div className="border-t pt-5">
              <h3 className="font-semibold text-gray-800 mb-3">
                Disponibilidad
              </h3>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="soloStock"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  checked={filtroStock}
                  onChange={(e) => setFiltroStock(e.target.checked)}
                />
                <label
                  htmlFor="soloStock"
                  className="ml-2.5 block text-sm text-gray-700"
                >
                  Solo productos con stock
                </label>
              </div>
            </div>

            {/* Productos Sustentables */}
            <div className="border-t pt-5">
              <h3 className="font-semibold text-gray-800 mb-3">
                Productos más Sustentables
              </h3>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="sustentable"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="sustentable"
                  className="ml-2.5 block text-sm text-gray-700"
                >
                  Climate Pledge Friendly
                </label>
              </div>
            </div>

            {/* Certificación */}
            <div className="border-t pt-5">
              <h3 className="font-semibold text-gray-800 mb-3">
                Certificación
              </h3>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="certificado"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="certificado"
                  className="ml-2.5 block text-sm text-gray-700"
                >
                  Marcas Premium
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Comparación de Productos
          </h1>
          <div className="flex space-x-4">
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-md">
              <ClipboardList className="mr-2 h-5 w-5" />
              <span>Mis informes</span>
            </button>
            <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200 shadow-md">
              <FileDown className="mr-2 h-5 w-5" />
              <span>Exportar a CSV</span>
            </button>
            <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-200 shadow-md">
              <span>Comparar Seleccionados (0)</span>
            </button>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-5 flex justify-between items-center border-b">
            <h2 className="text-lg font-semibold text-gray-800">
              Productos ({productosVisibles.length})
            </h2>
            <div className="relative w-64">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Buscar..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Tabla de productos */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Producto
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Precio Más Bajo
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Categoría
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Marketplaces Disponibles
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Características
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Comparar
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {productosVisibles.map((producto) => (
                  <tr key={producto.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-16 w-16">
                          <img
                            className="h-16 w-16 object-cover"
                            src={producto.imagen}
                            alt={producto.nombre}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {producto.nombre}
                          </div>
                          <div className="text-sm text-gray-500">
                            {producto.descripcion}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">
                        $ {producto.precio.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {
                          CATEGORIAS.find(
                            (cat) => cat.id === producto.categoria
                          )?.nombre
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {producto.marketplaces.map((marketplace) => (
                          <span
                            key={marketplace}
                            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {marketplace}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-500">
                        {producto.caracteristicas}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        Seleccionar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
