import { Button } from "../../ui/button";
import { useState } from "react";
import { IaButton, IaButton2 } from "../../ui/ia-button";
import { Plus, Edit, Trash, GripVertical, ChevronRight } from "lucide-react";
import {
  useSensor,
  useSensors,
  DndContext,
  DragEndEvent,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  useSortable,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Skeleton } from "../../ui/skeleton";
import { InputText } from "../../ui/input";

interface SectionItemProps {
  id: string;
  section: { id: number; title: string };
  editingSectionId: number | null;
  editingTitle: string;
  setEditingTitle: (title: string) => void;
  startEditing: (section: { id: number; title: string }) => void;
  saveEdit: () => void;
  deleteSection: (id: number) => void;
}

const SectionItem = ({
  id,
  section,
  editingSectionId,
  editingTitle,
  setEditingTitle,
  startEditing,
  saveEdit,
  deleteSection,
}: SectionItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition,
    zIndex: isDragging ? 1 : 0,
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-3 p-3 bg-white border ${isDragging ? "border-purple-300 shadow-md" : "border-gray-200"} rounded-md hover:border-purple-200 transition-colors`}
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing"
      >
        <GripVertical size={16} className="text-gray-400" />
      </div>
      <div className="flex-1">
        {editingSectionId === section.id ? (
          <div className="flex gap-2">
            <InputText
              type="text"
              value={editingTitle}
              onChange={(e) => setEditingTitle(e.target.value)}
              className="flex-1 text-xs border-none bg-gray-50 rounded-md p-1.5"
              autoFocus
            />
            <Button
              variant="outline"
              size="sm"
              onClick={saveEdit}
              className="text-xs py-1 px-2"
            >
              Guardar
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 text-xs font-medium text-purple-600 bg-purple-50 rounded-md">
              H2
            </span>
            <span className="text-sm text-gray-700">{section.title}</span>
          </div>
        )}
      </div>
      {editingSectionId !== section.id && (
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => startEditing(section)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Edit size={14} className="text-gray-500 hover:text-indigo-500" />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => deleteSection(section.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash size={14} className="text-gray-500 hover:text-red-500" />
          </Button>
        </div>
      )}
    </div>
  );
};

export function FormSchemaBlog({
  step,
  setStep,
}: {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [h2Sections, setH2Sections] = useState([
    { id: 1, title: "Introducción a las estrategias SEO" },
    { id: 2, title: "Las 10 técnicas más efectivas para mejorar tu ranking" },
    { id: 3, title: "Cómo implementar estas estrategias en tu web" },
    { id: 4, title: "Conclusiones y próximos pasos" },
  ]);

  const [newSectionTitle, setNewSectionTitle] = useState("");

  const [editingSectionId, setEditingSectionId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const [h2Recommendations] = useState([
    "Qué es el SEO y por qué es importante para tu negocio",
    "Análisis de palabras clave: la base de toda estrategia SEO",
    "Optimización on-page: elementos clave para mejorar tu posicionamiento",
    "Estrategias de construcción de enlaces que realmente funcionan",
    "Medición y seguimiento: cómo evaluar el éxito de tu estrategia SEO",
  ]);

  // Configuración de sensores para DnD
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setH2Sections((sections) => {
        const oldIndex = sections.findIndex(
          (s) => s.id.toString() === active.id
        );
        const newIndex = sections.findIndex((s) => s.id.toString() === over.id);

        return arrayMove(sections, oldIndex, newIndex);
      });
    }
  };

  const addSection = () => {
    if (newSectionTitle.trim() !== "") {
      const newId =
        h2Sections.length > 0
          ? Math.max(...h2Sections.map((s) => s.id)) + 1
          : 1;
      setH2Sections([...h2Sections, { id: newId, title: newSectionTitle }]);
      setNewSectionTitle("");
    }
  };

  const deleteSection = (id: number) => {
    setH2Sections(h2Sections.filter((section) => section.id !== id));
  };

  const startEditing = (section: { id: number; title: string }) => {
    setEditingSectionId(section.id);
    setEditingTitle(section.title);
  };

  const saveEdit = () => {
    if (editingSectionId !== null && editingTitle.trim() !== "") {
      setH2Sections(
        h2Sections.map((section) =>
          section.id === editingSectionId
            ? { ...section, title: editingTitle }
            : section
        )
      );
      setEditingSectionId(null);
      setEditingTitle("");
    }
  };

  const addRecommendation = (title: string) => {
    const newId =
      h2Sections.length > 0 ? Math.max(...h2Sections.map((s) => s.id)) + 1 : 1;
    setH2Sections([...h2Sections, { id: newId, title }]);
  };

  return (
    <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100">
        <div className="flex items-center justify-start gap-6">
          <div className="w-1 h-12 bg-purple-200 rounded" />
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-gray-600 text-md">
              Estructura del Contenido
            </h2>
            <span className="text-xs text-gray-500 leading-relaxed">
              Define la estructura de tu blog con secciones claras para mejorar
              la comprensión del lector y el posicionamiento en buscadores.
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setStep(step + 1)}
            className="flex items-center justify-center bg-transparent hover:bg-indigo-50"
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs text-indigo-500">Siguiente</span>
              <ChevronRight size={16} className="text-indigo-500" />
            </div>
          </Button>
        </div>
      </div>

      <div className="flex gap-8 w-full">
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-semibold text-gray-700">
              Estructura del Blog
            </h3>
            <IaButton text="Ordenar Estructura" />
          </div>

          <div className="flex flex-col gap-3">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={h2Sections.map((section) => section.id.toString())}
                strategy={verticalListSortingStrategy}
              >
                {h2Sections.map((section) => (
                  <SectionItem
                    key={section.id}
                    id={section.id.toString()}
                    section={section}
                    editingSectionId={editingSectionId}
                    editingTitle={editingTitle}
                    setEditingTitle={setEditingTitle}
                    startEditing={startEditing}
                    saveEdit={saveEdit}
                    deleteSection={deleteSection}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>

          <div className="flex gap-2 mt-2">
            <InputText
              type="text"
              placeholder="Título de la sección..."
              value={newSectionTitle}
              onChange={(e) => setNewSectionTitle(e.target.value)}
              className="flex-1 text-xs border-none bg-gray-50 rounded-md p-3"
            />
            <Button
              onClick={addSection}
              icon={<Plus size={14} />}
              className="flex items-center gap-1.5 bg-white hover:bg-indigo-50 text-indigo-600"
            >
              <span className="text-xs">Añadir</span>
            </Button>
          </div>

          <div className="flex flex-col gap-3 mt-4">
            <h3 className="text-xs font-semibold text-gray-700">
              Vista Previa de Estructura
            </h3>
            <div className="flex flex-col gap-3 bg-gray-50 rounded-lg p-6">
              <h2 className="text-sm font-medium text-gray-600 mb-3">
                30 estrategias SEO probadas para aumentar el tráfico de tu web
              </h2>
              {h2Sections.map((section) => (
                <div key={section.id} className="flex flex-col gap-3">
                  <h2 className="text-xs text-gray-600 mb-1">
                    {section.title}
                  </h2>
                  <div className="flex flex-col gap-1">
                    <Skeleton w="100%" h="1rem" />
                    <Skeleton w="100%" h="1rem" />
                    <Skeleton w="70%" h="1rem" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-80 flex-shrink-0 flex flex-col gap-4">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="text-balance text-xs font-medium text-gray-700">
                Recomendaciones
              </span>
              <IaButton2 />
            </div>
            <div className="flex flex-col gap-3 w-full">
              {h2Recommendations.map((title, index) => (
                <div
                  key={index}
                  className="relative p-0.5 bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 rounded-lg cursor-pointer transition-all duration-300 overflow-hidden hover:shadow-md"
                  onClick={() => addRecommendation(title)}
                >
                  <div className="flex flex-col gap-1 bg-white p-3 rounded-lg w-full h-full">
                    <div className="flex items-center gap-2">
                      <span className="inline-block px-2 py-0.5 text-xs font-medium text-purple-600 bg-purple-50 rounded-md">
                        H2
                      </span>
                    </div>
                    <p className="text-xs text-gray-700">{title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <h4 className="text-blue-700 font-medium text-sm mb-3">
              Consejos para una buena estructura:
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Mantén una jerarquía lógica (H2 → H3 → H4)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Incluye palabras clave en los títulos de sección
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Usa entre 4 y 7 secciones principales
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Mantén los títulos concisos y descriptivos
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Equilibra la longitud de tus secciones
                </span>
              </li>
            </ul>
          </div>

          {/* <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-gray-700 font-medium text-sm mb-3">
              Análisis SEO de estructura:
            </h4>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">
                    Distribución de encabezados
                  </span>
                  <span className="font-medium text-green-600">Buena</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full w-full">
                  <div
                    className="h-1.5 rounded-full bg-green-500"
                    style={{ width: "85%" }}
                  ></div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Uso de palabras clave</span>
                  <span className="font-medium text-yellow-600">Normal</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full w-full">
                  <div
                    className="h-1.5 rounded-full bg-yellow-500"
                    style={{ width: "60%" }}
                  ></div>
                </div>
              </div>

              <div className="mt-2">
                <h5 className="text-xs font-medium text-gray-600 mb-2">
                  Sugerencias:
                </h5>
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2">
                    <AlertTriangle
                      size={12}
                      className="text-yellow-500 mt-0.5 flex-shrink-0"
                    />
                    <span className="text-xs text-gray-600">
                      Incluye más palabras clave en tus H2
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle
                      size={12}
                      className="text-yellow-500 mt-0.5 flex-shrink-0"
                    />
                    <span className="text-xs text-gray-600">
                      Considera añadir más subsecciones
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
