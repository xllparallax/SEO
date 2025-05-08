import React, { useState } from "react";
import { Modal } from "../ui/modal";
import { ScheduleSelectorList } from "../restaurants/ScheduleSelectorList"; // Ajusta la ruta según tu estructura
import { Button } from "../ui/button"; // Ajusta la ruta según tu estructura
import { Calendar } from "lucide-react";

// Tipo para los horarios
type ScheduleEntry = {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
  hasSpecialDate: boolean;
  specialDate?: string;
  descriptionSpecialDate?: string;
};

export function RestaurantInfoTab() {
  // Estado para el modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Estado para el formulario (simplificado para el ejemplo)
  const [formData, setFormData] = useState({
    // Otros campos del formulario...
    restaurantSchedule: [] as ScheduleEntry[]
  });
  
  // Función para manejar los cambios en los horarios
  const handleScheduleChange = (updatedSchedules: ScheduleEntry[]) => {
    // Actualizar el estado local del modal
    setFormData(prevData => ({
      ...prevData,
      restaurantSchedule: updatedSchedules
    }));
  };
  
  // Función para guardar los cambios del modal
  const saveScheduleChanges = () => {
    // Aquí puedes hacer lo que necesites con los datos
    // Por ejemplo, enviarlo a un API o guardar en un estado global
    console.log("Horarios guardados:", formData.restaurantSchedule);
    
    // Cerrar el modal
    setIsModalOpen(false);
  };
  
  // El contenido del apartado Horarios en el formulario principal
  const renderScheduleSection = () => (
    <div className="pb-4 border-b border-gray-200">
      <h3 className="text-md font-medium text-black mb-3">Horarios</h3>
      <p className="text-sm text-text-light mb-4">
        Agrega los horarios de apertura, días de cierre o fechas especiales del restaurante.
      </p>
      
      {/* Botón para abrir el modal */}
      <Button 
        onClick={() => setIsModalOpen(true)}
        className="flex items-center gap-2"
        icon={<Calendar size={16} />}
      >
        {/* <Calendar size={16} /> */}
        Configurar horarios
      </Button>
      
      {/* Resumen de horarios (opcional) */}
      {formData.restaurantSchedule.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-md">
          <p className="text-sm font-medium">Horarios configurados: {formData.restaurantSchedule.length}</p>
          <ul className="mt-2 text-sm">
            {formData.restaurantSchedule.map((entry, idx) => (
              <li key={idx} className="flex items-center justify-between py-1 border-b border-gray-100 last:border-0">
                <span>{entry.dayOfWeek}</span>
                <span>{entry.openTime} - {entry.closeTime}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
  
  return (
    <div className=''>
      {/* Aquí iría el resto del código del renderRestaurantInfoTab */}
      {/* ... */}
      
      {/* Sección de horarios */}
      {renderScheduleSection()}
      
      {/* Modal para editar horarios */}
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        className="max-w-3xl p-6"
      >
        <div className="pt-6">
          <h3 className="text-lg font-medium text-black mb-4">Configuración de horarios</h3>
          
          <p className="text-sm text-gray-600 mb-6">
            Configure los días y horarios de apertura de su restaurante. 
            Puede añadir fechas especiales para días festivos o eventos.
          </p>
          
          {/* Componente ScheduleSelectorList */}
          <ScheduleSelectorList
            value={formData.restaurantSchedule}
            onChange={handleScheduleChange}
          />
          
          {/* Botones de acción */}
          <div className="mt-8 flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button 
              onClick={saveScheduleChanges}
            >
              Guardar horarios
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}