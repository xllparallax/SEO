import React, { useState } from "react";

interface BulkEditItem {
  id: string;
  name: string;
  type: "product" | "category";
  currentTitle: string;
  currentMetaDescription: string;
  currentH1: string;
  newTitle: string;
  newMetaDescription: string;
  newH1: string;
  selected: boolean;
}

export function BulkEditor() {
  const [items, setItems] = useState<BulkEditItem[]>([
    {
      id: "1",
      name: "iPhone 15 Pro",
      type: "product",
      currentTitle: "iPhone 15 Pro - Apple",
      currentMetaDescription:
        "Descubre el nuevo iPhone 15 Pro con las últimas tecnologías",
      currentH1: "iPhone 15 Pro",
      newTitle: "iPhone 15 Pro - Black Friday",
      newMetaDescription:
        "iPhone 15 Pro con descuento especial en Black Friday",
      newH1: "iPhone 15 Pro - Black Friday",
      selected: false,
    },
    {
      id: "2",
      name: "Samsung Galaxy S24",
      type: "product",
      currentTitle: "Samsung Galaxy S24 - Samsung",
      currentMetaDescription: "El nuevo Samsung Galaxy S24 con IA integrada",
      currentH1: "Samsung Galaxy S24",
      newTitle: "Samsung Galaxy S24 - Black Friday",
      newMetaDescription:
        "Samsung Galaxy S24 con oferta especial en Black Friday",
      newH1: "Samsung Galaxy S24 - Black Friday",
      selected: false,
    },
  ]);

  const [bulkEditMode, setBulkEditMode] = useState(false);
  const [bulkTitle, setBulkTitle] = useState("");
  const [bulkMetaDescription, setBulkMetaDescription] = useState("");
  const [bulkH1, setBulkH1] = useState("");

  const handleSelectItem = (itemId: string) => {
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const handleSelectAll = () => {
    const allSelected = items.every((item) => item.selected);
    setItems(items.map((item) => ({ ...item, selected: !allSelected })));
  };

  const handleBulkEdit = () => {
    setItems(
      items.map((item) =>
        item.selected
          ? {
              ...item,
              newTitle: bulkTitle || item.newTitle,
              newMetaDescription:
                bulkMetaDescription || item.newMetaDescription,
              newH1: bulkH1 || item.newH1,
            }
          : item
      )
    );
    setBulkEditMode(false);
    setBulkTitle("");
    setBulkMetaDescription("");
    setBulkH1("");
  };

  const selectedCount = items.filter((item) => item.selected).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Editor Masivo</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setBulkEditMode(true)}
            disabled={selectedCount === 0}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Editar Seleccionados ({selectedCount})
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            Aplicar Cambios
          </button>
        </div>
      </div>

      {/* Bulk Edit Modal */}
      {bulkEditMode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Edición Masiva</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título
                </label>
                <input
                  type="text"
                  value={bulkTitle}
                  onChange={(e) => setBulkTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nuevo título para todos los elementos"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Descripción
                </label>
                <textarea
                  value={bulkMetaDescription}
                  onChange={(e) => setBulkMetaDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Nueva meta descripción para todos los elementos"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  H1
                </label>
                <input
                  type="text"
                  value={bulkH1}
                  onChange={(e) => setBulkH1(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nuevo H1 para todos los elementos"
                />
              </div>
            </div>
            <div className="flex space-x-2 mt-6">
              <button
                onClick={handleBulkEdit}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Aplicar
              </button>
              <button
                onClick={() => setBulkEditMode(false)}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Items List */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <input
              type="checkbox"
              checked={items.every((item) => item.selected)}
              onChange={handleSelectAll}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="font-medium text-gray-900">Seleccionar Todo</span>
            <span className="text-sm text-gray-500">
              ({selectedCount} seleccionados)
            </span>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {items.map((item) => (
            <div key={item.id} className="p-4">
              <div className="flex items-start space-x-4">
                <input
                  type="checkbox"
                  checked={item.selected}
                  onChange={() => handleSelectItem(item.id)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.type === "product"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {item.type === "product" ? "Producto" : "Categoría"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Título
                      </label>
                      <input
                        type="text"
                        value={item.newTitle}
                        onChange={(e) =>
                          setItems(
                            items.map((i) =>
                              i.id === item.id
                                ? { ...i, newTitle: e.target.value }
                                : i
                            )
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        H1
                      </label>
                      <input
                        type="text"
                        value={item.newH1}
                        onChange={(e) =>
                          setItems(
                            items.map((i) =>
                              i.id === item.id
                                ? { ...i, newH1: e.target.value }
                                : i
                            )
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meta Descripción
                    </label>
                    <textarea
                      value={item.newMetaDescription}
                      onChange={(e) =>
                        setItems(
                          items.map((i) =>
                            i.id === item.id
                              ? { ...i, newMetaDescription: e.target.value }
                              : i
                          )
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
