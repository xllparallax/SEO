// MenuModal.tsx - Updated with edit functionality
import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { LuX } from 'react-icons/lu';
import axios from 'axios';
import ImageUploader from './ImageUploader';
import Swal from 'sweetalert2';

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
  const [formMode, setFormMode] = useState<'category' | 'item'>(editMode ? editType : 'category');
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

  // Handle category form submission
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!categoryForm.nameCategory.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Campo obligatorio',
        text: 'El nombre de la categoría no puede estar vacío.',
        confirmButtonText: 'Entendido',
      });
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

      Swal.fire({
        icon: 'success',
        title: editMode ? 'Categoría actualizada' : 'Categoría creada',
        text: `La categoría ha sido ${editMode ? 'actualizada' : 'creada'} correctamente.`,
        confirmButtonText: 'Aceptar',
      }).then(() => {
        onSuccess(); // Refresh data
        closeModal();
        setIsLoading(false);
      });

    } catch (error) {
      console.error(`Error ${editMode ? 'updating' : 'creating'} category:`, error);
      setIsLoading(false);

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: `Ocurrió un error al ${editMode ? 'actualizar' : 'crear'} la categoría. Intenta nuevamente.`,
        confirmButtonText: 'Cerrar',
      });
    }
  };


  // Handle item form submission
  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();

    const { organizationRestaurantMenuCategoryId, nameItem, descriptionItem, priceItem } = itemForm;

    if (!organizationRestaurantMenuCategoryId || !nameItem.trim() || !descriptionItem.trim() || priceItem <= 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor completa la categoría, el nombre del plato, la descripción y asegúrate de que el precio sea mayor a 0.',
        confirmButtonText: 'Entendido',
      });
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

      Swal.fire({
        icon: 'success',
        title: editMode ? 'Plato actualizado' : 'Plato creado',
        text: `El plato ha sido ${editMode ? 'actualizado' : 'creado'} correctamente.`,
        confirmButtonText: 'Aceptar',
      }).then(() => {
        onSuccess(); // Refresh data
        closeModal();
        setIsLoading(false);
      });

    } catch (error) {
      console.error(`Error ${editMode ? 'updating' : 'creating'} item:`, error);
      setIsLoading(false);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: `Ocurrió un error al ${editMode ? 'actualizar' : 'crear'} el plato. Intenta nuevamente.`,
      });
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
    <div className="p-6 max-h-screen overflow-y-auto">
      <button
        className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
        onClick={closeModal}
      >
        <LuX size={20} />
      </button>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2 text-center">
          {editMode ?
            (formMode === 'category' ? 'Editar categoría' : 'Editar plato') :
            (formMode === 'category' ? 'Crear nueva categoría' : 'Crear nuevo plato')
          }
        </h2>

        {!editMode && (
          <div className="flex justify-center mb-6">
            <div className="flex space-x-4">
              <Button
                variant={formMode === 'category' ? 'default' : 'outline'}
                onClick={() => setFormMode('category')}
              >
                Categoría
              </Button>
              <Button
                variant={formMode === 'item' ? 'default' : 'outline'}
                onClick={() => setFormMode('item')}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre de la categoría
            </label>
            <input
              type="text"
              name="nameCategory"
              value={categoryForm.nameCategory}
              onChange={handleCategoryChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Comentado por simplicidad, pero podemos descomentar si se quiere usar
          {itemMenu?.categories?.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Categoría padre (opcional)
              </label>
              <select
                name="parentCategoryId"
                value={categoryForm.parentCategoryId || ''}
                onChange={handleCategoryChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">-- Ninguna --</option>
                {itemMenu.categories.map((category: { id: string; nameCategory: string }) => (
                  <option key={category.id} value={category.id}>
                  {category.nameCategory}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Orden
            </label>
            <input
              type="number"
              name="order"
              value={categoryForm.order}
              onChange={handleCategoryChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div> */}

          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={closeModal}
              className="mr-2"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (editMode ? 'Actualizando...' : 'Creando...') : (editMode ? 'Actualizar categoría' : 'Crear categoría')}
            </Button>
          </div>
        </form>
      ) : (
        // Item form
        <form onSubmit={handleCreateItem}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría *
            </label>
            <select
              name="organizationRestaurantMenuCategoryId"
              value={itemForm.organizationRestaurantMenuCategoryId}
              onChange={handleItemChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">-- Seleccionar categoría --</option>
              {itemMenu?.categories?.map((category: { id: string; nameCategory: string }) => (
                <option key={category.id} value={category.id}>
                  {category.nameCategory}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del plato *
            </label>
            <input
              type="text"
              name="nameItem"
              value={itemForm.nameItem}
              onChange={handleItemChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción *
            </label>
            <textarea
              name="descriptionItem"
              value={itemForm.descriptionItem}
              onChange={handleItemChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              rows={3}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Precio *
            </label>
            <input
              type="text"
              name="priceItem"
              value={formatPriceDisplay(itemForm.priceItem)}
              onChange={handleFormattedPriceChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <ImageUploader
            label={`${editMode && itemForm.image ? 'Cambiar imagen' : 'Subir imagen'} (JPG, PNG)`}
            // required={!editMode && !itemForm.image}
            required={false}
            onFileChange={setImageFile}
          />

          {editMode && itemForm.image && (
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Imagen actual:</p>
              <img
                src={itemForm.image}
                alt="Imagen actual"
                className="w-32 h-32 object-cover rounded-md border border-gray-200"
              />
            </div>
          )}

          <div className="flex mb-4 space-x-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="vegetarianItem"
                name="vegetarianItem"
                checked={itemForm.vegetarianItem}
                onChange={handleItemChange}
                className="h-4 w-4 text-primary focus:ring-primary-light rounded"
              />
              <label htmlFor="vegetarianItem" className="ml-2 text-sm text-gray-700">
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
              <label htmlFor="available" className="ml-2 text-sm text-gray-700">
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
              <label htmlFor="recommended" className="ml-2 text-sm text-gray-700">
                Recomendado
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={closeModal}
              className="mr-2"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (editMode ? 'Actualizando...' : 'Creando...') : (editMode ? 'Actualizar plato' : 'Crear plato')}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}