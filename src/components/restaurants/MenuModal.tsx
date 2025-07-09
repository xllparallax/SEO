
import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import axios from 'axios';
import ImageUploader from './ImageUploader';
import Swal from 'sweetalert2';
import { Modal } from '../ui/modal';
import { AlertNotification, SuccessNotification } from '../ui/alerts'

// Define types if needed
type CategoryFormData = {
  organizationRestaurantMenuId: string;
  nameCategory: string;
  parentCategoryId?: string;
  order?: number;
};

type ItemFormData = {
  organizationRestaurantMenuCategoryId: string;
  nameItem: string;
  descriptionItem: string;
  priceItem: number;
  vegetarianItem: boolean;
  image?: string;
  available: boolean;
  recommended: boolean;
};

type MenuModalProps = {
  closeModal: () => void;
  itemMenu: any;
  onSuccess: () => void;
  editMode?: boolean;
  editItemData?: any;
  editType?: 'category' | 'item';
};

export default function MenuModal({
  closeModal,
  itemMenu,
  onSuccess,
  editMode = false,
  editItemData = null,
  editType = 'category'
}: MenuModalProps) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  // Form mode - either "category" or "item"
  const [isOpenModal, setIsOpenModal] = useState<boolean>(true);
  const [formMode, setFormMode] = useState<'category' | 'item'>(editMode ? editType : 'item');
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Category form state
  const [categoryForm, setCategoryForm] = useState<CategoryFormData>({
    organizationRestaurantMenuId: itemMenu.menuId,
    nameCategory: '',
    order: 0,
  });

  // Item form state
  const [itemForm, setItemForm] = useState<ItemFormData>({
    organizationRestaurantMenuCategoryId: '',
    nameItem: '',
    descriptionItem: '',
    priceItem: 0,
    vegetarianItem: false,
    image: '',
    available: true,
    recommended: false,
  });

  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  // Initialize edit data if in edit mode
  useEffect(() => {
    if (editMode && editItemData) {
      if (editType === 'category') {
        setCategoryForm({
          organizationRestaurantMenuId: itemMenu.menuId,
          nameCategory: editItemData.nameCategory || '',
          parentCategoryId: editItemData.parentCategoryId || undefined,
          order: editItemData.order || 0,
        });
      } else {
        setItemForm({
          organizationRestaurantMenuCategoryId: editItemData.categoryId || '',
          nameItem: editItemData.nameItem || '',
          descriptionItem: editItemData.descriptionItem || '',
          priceItem: editItemData.priceItem || 0,
          vegetarianItem: editItemData.vegetarianItem || false,
          image: editItemData.image || '',
          available: editItemData.available !== undefined ? editItemData.available : true,
          recommended: editItemData.recommended !== undefined ? editItemData.recommended : true,
        });
      }
    }
  }, [editMode, editItemData, editType, itemMenu.menuId]);

  const handleCloseModal = () => {
    setIsOpenModal(false);
    setTimeout(() => {
      closeModal();
    }, 100);
  };

  // Handle category form submission
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!categoryForm.nameCategory.trim()) {
      AlertNotification({ message: 'El nombre de la categoría no puede estar vacío.' })
      return;
    }

    setIsLoading(true);

    try {
      if (editMode && editItemData) {
        await axios.put(
          `${URL}/agents/update/category/menu/restaurant/${editItemData.id}`,
          categoryForm
        );
      } else {
        await axios.post(
          `${URL}/agents/add/category/menu/restaurant`,
          categoryForm
        );
      }
      SuccessNotification({ message: `La categoría ha sido ${editMode ? 'actualizada' : 'creada'} correctamente.` })
      onSuccess(); 
      handleCloseModal();
      setIsLoading(false);

    } catch (error) {
      console.error(`Error ${editMode ? 'updating' : 'creating'} category:`, error);
      setIsLoading(false);
      AlertNotification({ message: `Ocurrió un error al ${editMode? 'actualizar' : 'crear'} la categoría. Intenta nuevamente.` })
    }
  };

  // Handle item form submission
  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();

    const { organizationRestaurantMenuCategoryId, nameItem, descriptionItem, priceItem } = itemForm;

    if (!organizationRestaurantMenuCategoryId || !nameItem.trim() || !descriptionItem.trim()) {
      AlertNotification({ message: 'Por favor completa la categoría, el nombre del plato y la descripción.' })
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append('organizationRestaurantMenuCategoryId', organizationRestaurantMenuCategoryId);
      formData.append('nameItem', nameItem);
      formData.append('descriptionItem', descriptionItem);
      formData.append('priceItem', priceItem.toString());
      formData.append('vegetarianItem', String(itemForm.vegetarianItem));
      formData.append('available', String(itemForm.available));
      formData.append('recommended', String(itemForm.recommended));

      if (imageFile) {
        formData.append('image', imageFile);
      }

      const endpoint = editMode
        ? `${URL}/agents/update/menu/item/restaurant/${editItemData.id}`
        : `${URL}/agents/add/menu/item/restaurant`;

      const method = editMode ? axios.put : axios.post;

      await method(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      SuccessNotification({ message: `El plato ha sido ${editMode ? 'actualizado' : 'creado'} correctamente.` })
      onSuccess();
      handleCloseModal();
      setIsLoading(false);

    } catch (error) {
      console.error(`Error ${editMode ? 'updating' : 'creating'} item:`, error);
      setIsLoading(false);
      AlertNotification({ message: `Ocurrió un error al ${editMode ? 'actualizar' : 'crear'} el plato. Intenta nuevamente.` })
    }
  };

  // Formatea con puntos: 10000 -> "10.000"
  const formatPriceDisplay = (value: number | string): string => {
    const number = typeof value === 'string' ? parseInt(value.replace(/\./g, '')) : value;
    if (!number || isNaN(number)) return '';
    return new Intl.NumberFormat('es-CO').format(number);
  };

  // Maneja el cambio del input y guarda el número sin puntos
  const handleFormattedPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\./g, ''); // Elimina puntos
    const numericValue = parseInt(raw);
    if (!isNaN(numericValue)) {
      setItemForm(prev => ({ ...prev, priceItem: numericValue }));
    } else {
      setItemForm(prev => ({ ...prev, priceItem: 0 }));
    }
  };

  // Handle category form field changes
  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCategoryForm(prev => ({ ...prev, [name]: value }));
  };

  // Handle item form field changes
  const handleItemChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setItemForm(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setItemForm(prev => ({ ...prev, [name]: parseFloat(value) }));
    } else {
      setItemForm(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <Modal
      open={isOpenModal}
      onClose={handleCloseModal}
      className="p-6 max-h-screen overflow-y-auto dark:bg-gray-800">

      <div className="mb-6">
        <h2 className="text-md font-medium mb-2 text-left dark:text-white">
          {editMode ?
            (formMode === 'category' ? 'Editar categoría' : 'Editar plato') :
            (formMode === 'category' ? 'Crear nueva categoría' : 'Crear nuevo plato')
          }
        </h2>

        {!editMode && (
          <div className="flex justify-end mb-6">
            <div className="flex space-x-2">
              <Button
                variant={formMode === 'category' ? 'default' : 'outline'}
                onClick={() => setFormMode('category')}
                className='px-2 py-1.5 text-xs dark:text-gray-200'
              >
                Categoría
              </Button>
              <Button
                variant={formMode === 'item' ? 'default' : 'outline'}
                onClick={() => setFormMode('item')}
                className='px-2 py-1.5 text-xs dark:text-gray-200'
              >
                Plato
              </Button>
            </div>
          </div>
        )}
      </div>

      {formMode === 'category' ? (
        // Category form
        <form onSubmit={handleCreateCategory}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-500 mb-1">
              Nombre de la categoría
            </label>
            <input
              type="text"
              name="nameCategory"
              value={categoryForm.nameCategory}
              onChange={handleCategoryChange}
              className="w-full p-2 border px-2 py-1.5 text-sm border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-700"
              required
            />
          </div>

          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseModal}
              className="px-2 py-1.5 text-xs mr-2 dark:bg-indigo-900 dark:text-white"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="px-2 py-1.5 text-xs mr-2"
            >
              {isLoading ? (editMode ? 'Actualizando...' : 'Creando...') : (editMode ? 'Actualizar categoría' : 'Crear categoría')}
            </Button>
          </div>
        </form>
      ) : (
        // Item form
        <form onSubmit={handleCreateItem}>
          <div className="mb-4">
            {/* <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label> */}
            <select
              name="organizationRestaurantMenuCategoryId"
              value={itemForm.organizationRestaurantMenuCategoryId}
              onChange={handleItemChange}
              className="w-full p-2 px-2 py-1.5 text-sm border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-700"
              required
            >
              <option value="" className='text-xs text-gray-400'>- Seleccionar categoría -</option>
              {itemMenu?.categories?.map((category: { id: string; nameCategory: string }) => (
                <option key={category.id} value={category.id}>
                  {category.nameCategory}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            {/* <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del plato *
            </label> */}
            <input
              type="text"
              name="nameItem"
              value={itemForm.nameItem}
              onChange={handleItemChange}
              className="w-full p-2 px-2 py-1.5 text-sm border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-700"
              placeholder='Nombre del plato'
              required
            />
          </div>

          <div className="mb-4">
            {/* <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción *
            </label> */}
            <textarea
              name="descriptionItem"
              value={itemForm.descriptionItem}
              onChange={handleItemChange}
              className="w-full p-2 text-sm border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-700"
              placeholder='Descripción del plato, cartacteristicas, etc.'
              rows={3}
            />
          </div>

          <ImageUploader
            label={`${editMode && itemForm.image ? 'Cambiar imagen' : 'Subir imagen'} (JPG, PNG)`}
            required={false}
            onFileChange={setImageFile}
          />

          {/* {editMode && itemForm.image && (
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Imagen actual:</p>
              <img
                src={itemForm.image}
                alt="Imagen actual"
                className="w-32 h-32 object-cover rounded-md border border-gray-200"
              />
            </div>
          )} */}

          {/* PRECING */}
          <div className="bg-gray-50 dark:bg-gray-600 dark:text-white dark:border-gray-700 p-4 rounded-lg mb-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-white mb-4">Configuración de Precios</h3>

            <div className="text-sm text-gray-600 dark:text-white mb-4">
              <p className="mb-1">Notas</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>El precio es opcional. Si no se asigna, el plato se guardará sin precio.</li>
                <li>El precio debe ser un número positivo.</li>
                <li>No utilice separador de miles.</li>
                <li>No se permiten valores con símbolos de moneda ($, €, etc.).</li>
              </ul>
            </div>

            <div className='flex flex-row gap-4 items-end justify-end'>
              <div className="gap-4 text-center">
                <div className="bg-indigo-100 p-2 px-2 py-1 rounded text-sm font-medium text-indigo-800">Precio</div>
                {/* <div className="bg-indigo-100 p-2 rounded text-sm font-medium text-indigo-800">Precio Oferta</div> */}
              </div>

              <div className="flex flex-col gap-4 items-end">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-200">$</span>
                  <input
                    type="text"
                    name="priceItem"
                    value={formatPriceDisplay(itemForm.priceItem)}
                    onChange={handleFormattedPriceChange}
                    className="w-36 pl-6 pr-3 px-2 py-1 border border-gray-300 rounded-md text-sm dark:text-white dark:border-gray-500"
                    placeholder="25.000"
                  />
                </div>
                {/* <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="text"
                  className="w-full pl-6 pr-3 py-2 border border-gray-300 rounded-md text-sm"
                  placeholder="Ej: 25000"
                />
              </div> */}
              </div>
            </div>
          </div>

          <div className="flex mb-4 space-x-6">

            {/* <div className="mb-4 items-center">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio
              </label>
              <input
                type="text"
                name="priceItem"
                value={formatPriceDisplay(itemForm.priceItem)}
                onChange={handleFormattedPriceChange}
                className="w-full p-2 px-2 py-1.5 text-sm border border-gray-300 rounded-md"
                placeholder='0'
              />
            </div> */}

            <div className="flex items-center">
              <input
                type="checkbox"
                id="vegetarianItem"
                name="vegetarianItem"
                checked={itemForm.vegetarianItem}
                onChange={handleItemChange}
                className="h-4 w-4 text-primary focus:ring-primary-light rounded"
              />
              <label htmlFor="vegetarianItem" className="ml-2 text-sm text-gray-700 dark:text-white">
                Vegetariano
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="available"
                name="available"
                checked={itemForm.available}
                onChange={handleItemChange}
                className="h-4 w-4 text-primary focus:ring-primary-light rounded"
              />
              <label htmlFor="available" className="ml-2 text-sm text-gray-700 dark:text-white">
                Disponible
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="recommended"
                name="recommended"
                checked={itemForm.recommended}
                onChange={handleItemChange}
                className="h-4 w-4 text-primary focus:ring-primary-light rounded"
              />
              <label htmlFor="recommended" className="ml-2 text-sm text-gray-700 dark:text-white">
                Recomendado
              </label>
            </div>

          </div>

          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseModal}
              className="px-2 py-1.5 text-xs mr-2 dark:bg-indigo-600 dark:text-gray-200"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="px-2 py-1.5 text-xs mr-2"
            >
              {isLoading ? (editMode ? 'Actualizando...' : 'Creando...') : (editMode ? 'Actualizar plato' : 'Crear plato')}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}