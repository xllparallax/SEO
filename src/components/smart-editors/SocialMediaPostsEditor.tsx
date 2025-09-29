import { useState, useEffect } from "react";
import {
  Save,
  GripVertical,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SocialPostPreview from "../SocialPostPreview";
import SocialPostSelectionModal from "../SocialPostSelectionModal";
import type { SocialMediaPosts } from "../../types/smart-components";

interface SocialMediaPostsEditorProps {
  component: SocialMediaPosts;
  onUpdate: (updatedComponent: SocialMediaPosts) => void;
}

// Componente sortable para cada post de redes sociales
function SortableSocialPost({
  post,
  index,
  updateTempPost,
  openPostSelection,
}: {
  post: any;
  index: number;
  updateTempPost: (index: number, field: string, value: any) => void;
  openPostSelection: (index: number) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `social-post-${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      {/* Header de la posición con drag handle */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div
              className="p-1 text-gray-400 cursor-move hover:bg-gray-200 rounded"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="h-4 w-4" />
            </div>
            <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-medium">
              {post.position}
            </div>
            <h5 className="font-medium text-gray-900">Post {post.position}</h5>
          </div>
        </div>
      </div>

      {/* Contenido del post */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-500">Post Social</span>
            {post.post_id && (
              <span className="text-xs text-green-600">✓ Seleccionado</span>
            )}
          </div>
          <button
            onClick={() => openPostSelection(index)}
            className="text-blue-600 hover:text-blue-700 text-xs font-medium"
          >
            {post.post_id ? "Cambiar" : "Seleccionar"}
          </button>
        </div>

        {post.post_id ? (
          <SocialPostPreview
            postId={post.post_id}
            onRemove={() => {
              updateTempPost(index, "post_id", "");
            }}
          />
        ) : (
          <div className="text-center py-6 text-gray-300 border border-dashed border-gray-200 rounded-lg">
            <div className="text-2xl mb-2">📱</div>
            <p className="text-xs text-gray-400">Sin post seleccionado</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SocialMediaPostsEditor({
  component,
  onUpdate,
}: SocialMediaPostsEditorProps) {
  const [tempPosts, setTempPosts] = useState<any[]>([]);
  const [currentMaxPosts, setCurrentMaxPosts] = useState(
    component.props.maxPosts || 8
  );
  const [showPostSelection, setShowPostSelection] = useState(false);
  const [selectedPostIndex, setSelectedPostIndex] = useState<number | null>(
    null
  );

  // Inicializar tempPosts basado en maxPosts del componente
  useEffect(() => {
    const newTempPosts = [];
    const maxPosts = component.props.maxPosts || 8;

    for (let i = 0; i < maxPosts; i++) {
      newTempPosts.push({
        position: i + 1,
        post_id: "",
      });
    }
    setTempPosts(newTempPosts);
  }, [component.props.maxPosts]);

  const updateTempPost = (index: number, field: string, value: any) => {
    const newTempPosts = [...tempPosts];
    newTempPosts[index] = {
      ...newTempPosts[index],
      [field]: value,
    };
    setTempPosts(newTempPosts);
  };

  const handleSave = () => {
    // Extraer solo los IDs de los posts seleccionados
    const selectedPostIds = tempPosts
      .filter((post) => post.post_id)
      .map((post) => post.post_id);

    // Actualizar el componente con los nuevos datos
    onUpdate({
      ...component,
      props: {
        ...component.props,
        selectedPosts: selectedPostIds,
        maxPosts: currentMaxPosts,
      },
    });
  };

  const handleMaxPostsChange = (newValue: number) => {
    setCurrentMaxPosts(newValue);

    // Crear nuevos tempPosts
    const newTempPosts = [];
    for (let i = 0; i < newValue; i++) {
      newTempPosts.push({
        position: i + 1,
        post_id: "",
      });
    }
    setTempPosts(newTempPosts);
  };

  const openPostSelection = (index: number) => {
    setSelectedPostIndex(index);
    setShowPostSelection(true);
  };

  const handlePostSelection = (postId: string) => {
    if (selectedPostIndex !== null) {
      updateTempPost(selectedPostIndex, "post_id", postId);
    }
    setShowPostSelection(false);
    setSelectedPostIndex(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = tempPosts.findIndex(
        (_, idx) => `social-post-${idx}` === active.id
      );
      const newIndex = tempPosts.findIndex(
        (_, idx) => `social-post-${idx}` === over?.id
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newItems = arrayMove(tempPosts, oldIndex, newIndex);

        // Actualizar las posiciones
        const updatedItems = newItems.map((item, idx) => ({
          ...item,
          position: idx + 1,
        }));

        setTempPosts(updatedItems);
      }
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "instagram":
        return <Instagram className="h-5 w-5 text-pink-500" />;
      case "facebook":
        return <Facebook className="h-5 w-5 text-blue-600" />;
      case "twitter":
        return <Twitter className="h-5 w-5 text-blue-400" />;
      case "youtube":
        return <Youtube className="h-5 w-5 text-red-500" />;
      default:
        return <div className="h-5 w-5 bg-gray-400 rounded" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuración básica */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Configuración de Posts de Redes Sociales
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título de la Sección
            </label>
            <input
              type="text"
              value={component.props.title || ""}
              onChange={(e) => {
                onUpdate({
                  ...component,
                  props: {
                    ...component.props,
                    title: e.target.value,
                  },
                });
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Título de la sección de redes sociales"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Plataforma
            </label>
            <div className="flex items-center space-x-2">
              {getPlatformIcon(component.props.platform)}
              <span className="text-sm font-medium text-gray-700 capitalize">
                {component.props.platform}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Máximo Posts
            </label>
            <div className="flex items-center space-x-2">
              <button
                onClick={() =>
                  handleMaxPostsChange(Math.max(1, currentMaxPosts - 1))
                }
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-gray-500 hover:text-gray-700"
                disabled={currentMaxPosts <= 1}
              >
                <span className="text-sm">−</span>
              </button>

              <span className="w-12 text-center font-semibold text-gray-900">
                {currentMaxPosts}
              </span>

              <button
                onClick={() =>
                  handleMaxPostsChange(Math.min(20, currentMaxPosts + 1))
                }
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-gray-500 hover:text-gray-700"
                disabled={currentMaxPosts >= 20}
              >
                <span className="text-sm">+</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center space-x-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={component.props.showCaptions || false}
              onChange={(e) => {
                onUpdate({
                  ...component,
                  props: {
                    ...component.props,
                    showCaptions: e.target.checked,
                  },
                });
              }}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">Mostrar captions</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={component.props.showEngagement || false}
              onChange={(e) => {
                onUpdate({
                  ...component,
                  props: {
                    ...component.props,
                    showEngagement: e.target.checked,
                  },
                });
              }}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              Mostrar engagement
            </span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={component.props.autoSync || false}
              onChange={(e) => {
                onUpdate({
                  ...component,
                  props: {
                    ...component.props,
                    autoSync: e.target.checked,
                  },
                });
              }}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              Sincronización automática
            </span>
          </label>
        </div>
      </div>

      {/* Configuración de posts */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-900">
            Posts Seleccionados ({tempPosts.length}/{currentMaxPosts})
          </h4>
          <span className="text-xs text-gray-500">Arrastra para reordenar</span>
        </div>

        {tempPosts.length > 0 ? (
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={tempPosts.map((_, index) => `social-post-${index}`)}
              strategy={rectSortingStrategy}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tempPosts.map((post: any, index: number) => (
                  <SortableSocialPost
                    key={`social-post-${index}`}
                    post={post}
                    index={index}
                    updateTempPost={updateTempPost}
                    openPostSelection={openPostSelection}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        ) : (
          <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
            <p className="text-sm mb-2">No hay posts configurados</p>
            <p className="text-xs">
              Ajusta la cantidad de posts arriba para comenzar
            </p>
          </div>
        )}

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Guardar Configuración
          </button>
        </div>
      </div>

      {/* Modal de Selección de Posts */}
      {showPostSelection && (
        <SocialPostSelectionModal
          platform={component.props.platform}
          selectedPostId={tempPosts[selectedPostIndex || 0]?.post_id || ""}
          onSelect={handlePostSelection}
          onClose={() => {
            setShowPostSelection(false);
            setSelectedPostIndex(null);
          }}
        />
      )}
    </div>
  );
}
