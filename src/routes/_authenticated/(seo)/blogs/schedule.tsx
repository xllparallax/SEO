import { createFileRoute } from "@tanstack/react-router";
import { Schedule } from "./-components/schedule";
import { useState } from "react";
import { format } from "date-fns";
import { Section } from "../../../../components/ui/secction";

export type ScheduleBlog = {
  id: number;
  titulo: string;
  categoria: string;
  estado: "Borrador" | "Pendiente" | "Publicado" | "Programado";
  fechaCreacion: string;
  fechaPublicacion: string;
  descripcion: string;
  tags: string[];
};

export const Route = createFileRoute("/_authenticated/(seo)/blogs/schedule")({
  component: RouteComponent,
});

function RouteComponent() {
  const [nuevoBlog, setNuevoBlog] = useState<Partial<ScheduleBlog>>({
    titulo: "",
    categoria: "",
    estado: "Programado",
    fechaCreacion: format(new Date(), "yyyy-MM-dd"),
    fechaPublicacion: format(
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      "yyyy-MM-dd"
    ),
    descripcion: "",
    tags: [],
  });

  // Estado para el tag que se está escribiendo
  const [tagInput, setTagInput] = useState("");

  // Estado para la lista de blogs programados
  const [blogsProgramados, setBlogsProgramados] = useState<ScheduleBlog[]>([
    {
      id: 1,
      titulo: "Estrategias de SEO para 2023",
      categoria: "Marketing Digital",
      estado: "Programado",
      fechaCreacion: "2023-05-01",
      fechaPublicacion: "2023-05-10",
      descripcion:
        "Análisis de las mejores estrategias de SEO para el próximo año",
      tags: ["SEO", "Marketing Digital", "Estrategia"],
    },
    {
      id: 2,
      titulo: "Cómo aumentar el tráfico orgánico",
      categoria: "Tráfico Web",
      estado: "Borrador",
      fechaCreacion: "2023-05-05",
      fechaPublicacion: "2023-05-15",
      descripcion:
        "Guía completa para aumentar el tráfico orgánico de tu sitio web",
      tags: ["Tráfico", "SEO", "Contenido"],
    },
  ]);

  // Estado para mostrar el calendario o la lista
  const [vistaCalendario, setVistaCalendario] = useState(false);

  // Función para manejar cambios en el formulario
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setNuevoBlog((prev) => ({ ...prev, [name]: value }));
  };

  // Función para agregar un tag
  const agregarTag = () => {
    if (tagInput.trim() && !nuevoBlog.tags?.includes(tagInput.trim())) {
      setNuevoBlog((prev) => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  // Función para eliminar un tag
  const eliminarTag = (tagToRemove: string) => {
    setNuevoBlog((prev) => ({
      ...prev,
      tags: prev.tags?.filter((tag) => tag !== tagToRemove) || [],
    }));
  };

  // Función para guardar un nuevo blog programado
  const guardarBlogProgramado = () => {
    if (nuevoBlog.titulo && nuevoBlog.categoria && nuevoBlog.fechaPublicacion) {
      const newBlog: ScheduleBlog = {
        id: Date.now(),
        titulo: nuevoBlog.titulo,
        categoria: nuevoBlog.categoria,
        estado: nuevoBlog.estado as
          | "Borrador"
          | "Pendiente"
          | "Publicado"
          | "Programado",
        fechaCreacion:
          nuevoBlog.fechaCreacion || format(new Date(), "yyyy-MM-dd"),
        fechaPublicacion: nuevoBlog.fechaPublicacion,
        descripcion: nuevoBlog.descripcion || "",
        tags: nuevoBlog.tags || [],
      };

      setBlogsProgramados([...blogsProgramados, newBlog]);

      // Resetear el formulario
      setNuevoBlog({
        titulo: "",
        categoria: "",
        estado: "Programado",
        fechaCreacion: format(new Date(), "yyyy-MM-dd"),
        fechaPublicacion: format(
          new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          "yyyy-MM-dd"
        ),
        descripcion: "",
        tags: [],
      });
    }
  };

  return (
    <Section>
      <div className="bg-indigo-600 text-white rounded-lg p-6 mb-6">
        <h1 className="text-2xl font-bold mb-2">Programación de Blogs</h1>
        <p className="text-indigo-100">
          Crea y programa tus blogs de forma automatizada
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulario de programación */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium mb-4">Programar Nuevo Blog</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título del Blog
                </label>
                <input
                  type="text"
                  name="titulo"
                  value={nuevoBlog.titulo}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Escribe el título del blog"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría
                </label>
                <input
                  type="text"
                  name="categoria"
                  value={nuevoBlog.categoria}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Ej: Marketing Digital"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  name="descripcion"
                  value={nuevoBlog.descripcion}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Breve descripción del contenido"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Creación
                  </label>
                  <input
                    type="date"
                    name="fechaCreacion"
                    value={nuevoBlog.fechaCreacion}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Publicación
                  </label>
                  <input
                    type="date"
                    name="fechaPublicacion"
                    value={nuevoBlog.fechaPublicacion}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  name="estado"
                  value={nuevoBlog.estado}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Borrador">Borrador</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Programado">Programado</option>
                  <option value="Publicado">Publicado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags
                </label>
                <div className="flex">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Añadir tag"
                    onKeyPress={(e) =>
                      e.key === "Enter" && (e.preventDefault(), agregarTag())
                    }
                  />
                  <button
                    type="button"
                    onClick={agregarTag}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-r-md hover:bg-indigo-700 focus:outline-none"
                  >
                    Añadir
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {nuevoBlog.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => eliminarTag(tag)}
                        className="ml-1.5 inline-flex text-indigo-400 hover:text-indigo-600 focus:outline-none"
                      >
                        <svg
                          className="h-3 w-3"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={guardarBlogProgramado}
                  className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none"
                >
                  Programar Blog
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de blogs programados */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-lg font-medium">Blogs Programados</h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setVistaCalendario(false)}
                  className={`p-2 rounded ${
                    !vistaCalendario
                      ? "bg-indigo-100 text-indigo-600"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => setVistaCalendario(true)}
                  className={`p-2 rounded ${
                    vistaCalendario
                      ? "bg-indigo-100 text-indigo-600"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v10H5V5z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {vistaCalendario ? (
              <div className="p-4">
                <Schedule scheduledBlogs={blogsProgramados} />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Título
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
                        Estado
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Fecha Creación
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Fecha Publicación
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {blogsProgramados.map((blog) => (
                      <tr key={blog.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {blog.titulo}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">
                            {blog.categoria}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              blog.estado === "Publicado"
                                ? "bg-green-100 text-green-800"
                                : blog.estado === "Programado"
                                ? "bg-yellow-100 text-yellow-800"
                                : blog.estado === "Pendiente"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {blog.estado}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {blog.fechaCreacion}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {blog.fechaPublicacion}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-indigo-600 hover:text-indigo-900">
                              <svg
                                className="h-5 w-5"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                                />
                              </svg>
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <svg
                                className="h-5 w-5"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
