import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { InputText } from '../../../../../components/ui/input';
import { Plus, Smartphone, Settings, Trash2 } from 'lucide-react';
import { Button } from '../../../../../components/ui/button';
import Card, { CardContent, CardHeader, CardTitle } from '../../../../../components/ui/card';
import { useAuth } from '../../../../../auth';
import WhatsAppConnection from '../../../../../restaurants/components/whatsapp/WhatsAppConnection';
import WhatsAppChats from '../../../../../restaurants/components/whatsapp/WhatsAppChats';

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/whatsapp/',
)({
  component: RouteComponent,
})

interface WhatsAppConnection {
  id: string;
  name: string;
  status: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
  qr_code?: string;
  runtime_status?: {
    connected: boolean;
    hasQR: boolean;
    timestamp: number;
  };
}

function RouteComponent() {
  // const URL = 'http://localhost:3011'
  const companyId = '54cb9513-c8f9-4057-8e43-201c0192ddde' // Usar tu ID real

  const { data } = useAuth();
  const [connections, setConnections] = useState<WhatsAppConnection[]>([]);
  const [selectedConnection, setSelectedConnection] = useState<WhatsAppConnection | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newConnectionName, setNewConnectionName] = useState('');
  const [creating, setCreating] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3011/api';

  // Cargar conexiones de WhatsApp
  const loadConnections = async () => {
    if (!companyId) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/connections/${companyId}`);
      const data = await response.json();
      
      if (data.success && data.data.connections) {
        setConnections(data.data.connections);
        // Seleccionar la conexión por defecto o la primera
        const defaultConnection = data.data.connections.find((conn: any) => conn.isDefault) || data.data.connections[0];
        if (defaultConnection) {
          setSelectedConnection(defaultConnection);
          setIsConnected(defaultConnection.status === 'CONNECTED');
        }
      }
    } catch (error) {
      console.error('Error loading connections:', error);
    } finally {
      setLoading(false);
    }
  };

  // Crear nueva conexión
  const createConnection = async () => {
    if (!companyId || !newConnectionName.trim()) return;
    
    setCreating(true);
    try {
      const response = await fetch(`${API_BASE_URL}/connections/${companyId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: newConnectionName.trim(),
          isDefault: connections.length === 0 // Primera conexión es por defecto
        })
      });

      const result = await response.json();
      
      if (result.success) {
        const newConnection = result.data;
        setConnections([...connections, newConnection]);
        setSelectedConnection(newConnection);
        setIsConnected(false);
        setNewConnectionName('');
        setShowCreateModal(false);
      } else {
        alert(result.error || 'Error creando conexión');
      }
    } catch (error) {
      console.error('Error creating connection:', error);
      alert('Error creando conexión');
    } finally {
      setCreating(false);
    }
  };

  // Eliminar conexión
  const deleteConnection = async (connectionId: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta conexión?')) return;
    
    try {
      const response = await fetch(
        `${API_BASE_URL}/connections/${connectionId}/delete-connection/${companyId}`,
        { method: 'DELETE' }
      );
      
      const result = await response.json();
      
      if (result.success) {
        setConnections(connections.filter(conn => conn.id !== connectionId));
        if (selectedConnection?.id === connectionId) {
          setSelectedConnection(null);
          setIsConnected(false);
        }
      } else {
        alert(result.error || 'Error eliminando conexión');
      }
    } catch (error) {
      console.error('Error deleting connection:', error);
      alert('Error eliminando conexión');
    }
  };

  // Manejar conexión exitosa
  const handleConnectionSuccess = () => {
    setIsConnected(true);
    // Recargar connections para actualizar status
    loadConnections();
  };

  // Seleccionar conexión
  const selectConnection = (connection: WhatsAppConnection) => {
    setSelectedConnection(connection);
    setIsConnected(connection.status === 'CONNECTED');
  };

  useEffect(() => {
    loadConnections();
  }, [companyId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">WhatsApp Business</h1>
          <p className="text-gray-500">
            Gestiona tus conexiones de WhatsApp y chats
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateModal(true)} 
          className="flex items-center gap-2"
          icon={<Plus className="w-4 h-4 mr-2" /> }
        >
          Nueva Conexión
        </Button>
      </div>

      {/* Modal crear conexión */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Nueva Conexión WhatsApp</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Nombre de la conexión
                </label>
                <InputText
                  placeholder="Ej: WhatsApp Principal"
                  value={newConnectionName}
                  onChange={(e) => setNewConnectionName(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && newConnectionName.trim()) {
                      createConnection();
                    }
                  }}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowCreateModal(false);
                    setNewConnectionName('');
                  }}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={createConnection}
                  disabled={!newConnectionName.trim() || creating}
                  className="flex-1"
                >
                  {creating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creando...
                    </>
                  ) : (
                    'Crear'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {connections.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Smartphone className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No hay conexiones WhatsApp</h3>
            <p className="text-gray-500 text-center mb-4">
              Crea tu primera conexión para comenzar a usar WhatsApp Business
            </p>
            <Button onClick={() => setShowCreateModal(true)} icon={<Plus className="w-4 h-4 mr-2" />} >
              
              Crear Primera Conexión
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Sidebar de conexiones */}
          <div className="xl:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Conexiones ({connections.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {connections.map((connection) => (
                  <div
                    key={connection.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors relative group ${
                      selectedConnection?.id === connection.id
                        ? 'bg-blue-50 border-blue-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div 
                      onClick={() => selectConnection(connection)}
                      className="flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium">{connection.name}</h4>
                        <p className="text-sm text-gray-500">
                          {connection.status === 'CONNECTED' ? 'Conectado' :
                           connection.status === 'CONNECTING' ? 'Conectando' :
                           'Desconectado'}
                        </p>
                        {connection.isDefault && (
                          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                            Por defecto
                          </span>
                        )}
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        connection.status === 'CONNECTED' ? 'bg-green-500' :
                        connection.status === 'CONNECTING' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`} />
                    </div>
                    
                    {/* Botón eliminar */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteConnection(connection.id);
                      }}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Componente de conexión */}
            {selectedConnection && (
              <WhatsAppConnection
                connectionId={selectedConnection.id}
                connectionName={selectedConnection.name}
                companyId={companyId!}
                onConnected={handleConnectionSuccess}
              />
            )}
          </div>

          {/* Área principal de chats */}
          <div className="xl:col-span-3">
            {selectedConnection ? (
              <WhatsAppChats
                connectionId={selectedConnection.id}
                companyId={companyId!}
                isConnected={isConnected}
              />
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center h-64">
                  <div className="text-center text-gray-500">
                    <Smartphone className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Selecciona una conexión para gestionar chats</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );


}