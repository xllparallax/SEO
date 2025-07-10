import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Category, Item, MenuRestaurant } from '../../../../../types'
import axios from 'axios'
import { Button } from '../../../../../components/ui/button'
import {
  LuArrowLeft,
  LuArrowRight,
  LuFilter,
  LuPlus,
  LuSearch,
  LuUpload,
} from 'react-icons/lu'
import MenuModal from '../../../../../components/restaurants/MenuModal'
import { Camera, LucideEdit } from 'lucide-react'
import Card, { CardContent } from '../../../../../components/restaurants/Card'
import restLoading from '../../../../../../public/restaurants-loading.svg'
import MenuExcelUploader from '../../../../../components/restaurants/MenuExcelUploader'
import { useAuth } from "../../../../../context/auth"
import { Section } from '../../../../../components/ui/section'

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/menu/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  // const { data } = authClient.useSession()
  const { data } = useAuth()
  const [isOpen, setIsOpen] = useState(false);
  const [itemMenu, setItemMenu] = useState<MenuRestaurant | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [allItems, setAllItems] = useState<Item[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [displayedItems, setDisplayedItems] = useState<Item[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showUnavailable, setShowUnavailable] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [editItemData, setEditItemData] = useState<Item | Category | null>(null);
  const [editType, setEditType] = useState<'category' | 'item'>('item');
  const [isExcelUploaderOpen, setIsExcelUploaderOpen] = useState(false);

  const organizationId = data?.session?.activeOrganizationId || undefined;

  const fetchData = async () => {
    // const organizationId = '4c9fc8a1-cbc1-4385-b1e6-0f6ddaead4c6';
    try {
      const response = await axios.get(
        `${URL}/agents/get/menu/restaurant/dashboard/${organizationId}`
      );
      setItemMenu(response.data);

      const allMenuItems = response.data.categories.flatMap((category: Category) =>
        category.items.map((item: Item) => ({
          ...item,
          categoryName: category.nameCategory,
          categoryId: category.id
        }))
      );

      setAllItems(allMenuItems);
      setTotalItems(allMenuItems.length);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching menu data:', error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!allItems.length) return;

    let filteredItems = [...allItems];

    if (searchTerm) {
      filteredItems = filteredItems.filter(item =>
        item.nameItem.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.descriptionItem?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      filteredItems = filteredItems.filter(item => item.categoryId === selectedCategory);
    }

    if (!showUnavailable) {
      filteredItems = filteredItems.filter(item => item.available);
    }

    setTotalItems(filteredItems.length);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setDisplayedItems(filteredItems.slice(startIndex, endIndex));

  }, [allItems, searchTerm, selectedCategory, showUnavailable, currentPage, itemsPerPage]);

  const openModal = (mode: 'create' | 'edit' = 'create', type: 'category' | 'item' = 'category', data: Item | Category | null = null) => {
    if (mode === 'edit') {
      setEditMode(true);
      setEditItemData(data);
      setEditType(type);
    } else {
      setEditMode(false);
      setEditItemData(null);
      setEditType('category');
    }
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setEditMode(false);
    setEditItemData(null);
  };

  const handleSuccess = () => {
    fetchData();
    closeModal();
  };

  const handlePagination = (page: number) => {
    setCurrentPage(page);
  };

  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  const handleToggleAvailability = async (itemId: string, currentAvailability: boolean) => {
    try {
      const formData = new FormData();
      formData.append('available', String(!currentAvailability));

      await axios.put(
        `${URL}/agents/update/menu/item/restaurant/${itemId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      // console.log(`Toggling availability for item ${itemId} to ${!currentAvailability}`);
      fetchData();
    } catch (error) {
      console.error("Error updating item availability:", error);
    }
  };

  // const handleDeleteItem = async (itemId: string) => {
  //   if (confirm("¿Estás seguro de que deseas eliminar este elemento?")) {
  //     try {
  //       // console.log(`Deleting item ${itemId}`);
  //       fetchData();
  //     } catch (error) {
  //       console.error("Error deleting item:", error);
  //     }
  //   }
  // };

  const handleEditItem = (item: Item) => {
    openModal('edit', 'item', item);
  };

  const handleEditCategory = (category: Category) => {
    openModal('edit', 'category', category);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };

  const handleShowUnavailableChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShowUnavailable(e.target.checked);
    setCurrentPage(1);
  };

  const toggleExcelUploader = () => {
    setIsExcelUploaderOpen(!isExcelUploaderOpen);
  };

  // if (isLoading) {
  //   return <div className="flex justify-center items-center h-64">Cargando menú...</div>;
  // }

  return (
    <>
      {isLoading ? (
        <div className="flex-1 flex flex-col h-full overflow-y-auto gap-4">
          <div className="flex flex-col justify-center items-center h-full">
            <img
              src={restLoading}
              alt="Cargando menú..."
              className="w-36 h-36 animate-spin"
              style={{ animationDuration: '3s' }}
              draggable="false"
            />
          </div>
          {/* <div className="flex justify-center items-center h-64">Cargando menú...</div> */}
        </div>
      ) : (
        <Section>
          <div className="flex-1 flex flex-col h-full overflow-y-auto gap-4">

            <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4 md:gap-0">
              <div>
                <h1 className="text-2xl font-semibold text-dark dark:text-white">Gestión de menús</h1>
                <p className="text-light dark:text-white">Gestiona los elementos del menú de tu restaurante</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  icon={<LuUpload size={14} />}
                  onClick={toggleExcelUploader}
                  className="px-2 py-1.5 dark:bg-indigo-600 dark:text-gray-200"
                >
                  Cargar desde excel
                </Button>
                <Button
                  icon={<LuPlus size={14} />}
                  onClick={() => openModal('create', 'item')}
                  className="px-2 py-1.5"
                >
                  Agregar elemento al menú
                </Button>
              </div>
            </div>

            {/* Modal para cargar archivo Excel */}
            {isExcelUploaderOpen && itemMenu && (
              <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-2xl relative z-50">
                  <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-semibold dark:text-white">Cargar menú desde Excel</h2>
                    <button
                      onClick={toggleExcelUploader}
                      className="text-gray-500 hover:text-gray-700 text-lg"
                    >
                      <span className="text-2xl">&times;</span>
                    </button>
                  </div>
                  <div className="p-4">
                    <MenuExcelUploader
                      organizationId={organizationId || ''}
                      organizationRestaurantMenuId={itemMenu.menuId}
                      onSuccess={() => {
                        fetchData();
                        toggleExcelUploader();
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {isOpen && itemMenu && (
              <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-3xl relative z-50">
                  <MenuModal
                    closeModal={closeModal}
                    itemMenu={itemMenu}
                    onSuccess={handleSuccess}
                    editMode={editMode}
                    editItemData={editItemData}
                    editType={editType}
                  />
                </div>
              </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-lg rounded-card shadow-card p-4 mb-6">
              <div className="flex flex-col md:flex-row flex-wrap md:items-center gap-4 w-full">
                <div className="relative flex-1 min-w-[200px]">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LuSearch size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Buscar elementos del menú..."
                    className="block w-full pl-10 pr-3 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-gray-400 sm:text-sm"
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </div>

                {/* Selector de categoría como botón */}
                <div className="relative min-w-[200px]">
                  <select
                    className="appearance-none block w-full pl-3 pr-10 py-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                  >
                    <option value="all">Todas las categorías</option>
                    {itemMenu?.categories?.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.nameCategory}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <LuFilter size={18} className="text-gray-400" />
                  </div>
                </div>

                {/* Botón de editar categoría */}
                {selectedCategory !== "all" && (
                  <Button
                    variant="outline"
                    onClick={() => handleEditCategory(itemMenu?.categories.find(c => c.id === selectedCategory)!)}
                    className="px-3 py-1.5 text-xs dark:bg-indigo-600 dark:text-gray-200 dark:border-indigo-600"
                    icon={<LucideEdit size={14} />}
                  >
                    Editar categoría
                  </Button>
                )}

                <div className="flex items-center ml-auto">
                  <label htmlFor="toggle-show" className="text-sm font-medium text-text-dark mr-2 dark:text-white">
                    Mostrar no disponibles
                  </label>

                  <label className="relative inline-block w-11 h-6 cursor-pointer group">
                    <input
                      type="checkbox"
                      id="toggle-show"
                      className="sr-only peer"
                      checked={showUnavailable}
                      onChange={handleShowUnavailableChange}
                    />
                    <div className="w-11 h-6 bg-slate-300 rounded-full transition-colors duration-300 
                      peer-checked:bg-indigo-500
                      group-hover:brightness-95"
                    />
                    <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md 
                      transition-transform duration-300 
                      peer-checked:translate-x-5 
                      group-hover:brightness-105"
                    />
                  </label>
                </div>

              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(!displayedItems || displayedItems.length === 0) ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-text-light">No hay elementos en el menú que coincidan con los filtros</p>
                </div>
              ) : (
                displayedItems.map((item) => (
                  <Card key={item.id} className="flex flex-col gap-4 h-full">
                    <div className="relative h-40 rounded-t-card overflow-hidden">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.nameItem}
                          className="w-full h-full object-cover rounded-lg"
                          draggable="false"
                        />
                      ) : (
                        <div className='w-full h-full bg-gray-200 flex items-center justify-center rounded-lg'>
                          <Camera size={35} className='text-gray-300' />
                        </div>
                      )}
                      {!item.available && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <span className="text-white font-medium text-lg">No disponible</span>
                        </div>
                      )}
                    </div>

                    <CardContent className="flex flex-col gap-4 p-1">
                      <div className="flex justify-between items-start">
                        <div className='flex flex-col gap-1'>
                          <h3 className="text-xs text-gray-700 dark:text-gray-300 line-clamp-1">{item.nameItem}</h3>
                          <p className="text-[11px] text-gray-500 dark:text-gray-200">{item.categoryName}</p>
                        </div>
                        <div className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-300">
                          ${new Intl.NumberFormat('es-CO').format(item.priceItem)}
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 dark:text-gray-200 line-clamp-2">{item.descriptionItem}</p>

                      <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          icon={<LucideEdit size={14} />}
                          onClick={() => handleEditItem(item)}
                          className='px-2 py-1.5 text-xs justify-center dark:bg-indigo-600 dark:text-gray-200 dark:border-indigo-600'
                        >
                          Editar
                        </Button>

                        {/* <div className="flex gap-1 items-center">
                    <span className="text-[10px] text-text-dark mr-1">
                      {item.available ? 'Disponible' : 'No disponible'}
                    </span>
                    <label htmlFor={`toggle-item-${item.id}`} className="sr-only">
                      Toggle disponibilidad
                    </label>

                    <label className="relative inline-block w-8 h-4 cursor-pointer group">
                      <input
                        type="checkbox"
                        id={`toggle-item-${item.id}`}
                        className="sr-only peer"
                        checked={item.available}
                        onChange={() => handleToggleAvailability(item.id, item.available)}
                      />
                      <div className="w-8 h-4 bg-slate-300 rounded-full transition-colors duration-300 peer-checked:bg-indigo-500" />
                      <div className="absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full shadow-md 
      transition-transform duration-300 peer-checked:translate-x-4 group-hover:scale-105" />
                    </label>
                  </div> */}

                        <div className="flex gap-2 sm:flex-row justify-center items-center text-center">
                          <select
                            value={item.available ? "available" : "unavailable"}
                            onChange={() => handleToggleAvailability(item.id, item.available)}
                            className="bg-white border border-gray-300 text-gray-700 dark:bg-gray-700 dark:text-white dark:border-gray-700 rounded-full px-4 py-1 text-xs shadow-sm transition-all duration-200 ease-in-out hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                          >
                            <option value="available">Disponible</option>
                            <option value="unavailable">No disponible</option>
                          </select>
                        </div>

                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {totalItems > 0 && (
              <div className="flex flex-col sm:flex-row justify-center items-center mt-6 gap-3 sm:gap-4 text-center">
                <Button
                  onClick={() => handlePagination(currentPage - 1)}
                  className="px-2 py-1.5 text-sm w-full justify-center sm:w-auto"
                  disabled={currentPage === 1}
                  icon={<LuArrowLeft size={16} />}
                >
                  Anterior
                </Button>

                <span className="text-sm sm:text-base text-gray-700 dark:text-gray-200">
                  Página {currentPage} de {totalPages}
                </span>

                <Button
                  onClick={() => handlePagination(currentPage + 1)}
                  className="px-2 py-1.5 text-sm w-full justify-center sm:w-auto"
                  disabled={currentPage === totalPages}
                  icon={<LuArrowRight size={16} />}
                >
                  Siguiente
                </Button>
              </div>
            )}

          </div>
        </Section>
      )}
    </>
  );
}