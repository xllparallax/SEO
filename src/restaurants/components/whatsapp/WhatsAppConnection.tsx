import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '../../../components/ui/button';
import Card, { CardContent, CardHeader, CardTitle } from '../../../components/restaurants/Card';
import Badge from '../../../components/restaurants/Bagde';
import { QrCode, Smartphone, Wifi, WifiOff, Battery, Plug } from 'lucide-react';

interface ConnectionStatus {
  connected: boolean;
  hasQR: boolean;
  connectionState: string;
  dbStatus: string;
  deviceInfo?: {
    id: string;
    name: string;
    platform: string;
    version: string;
  };
  battery?: number;
  plugged?: boolean;
}

interface WhatsAppConnectionProps {
  connectionId: string;
  connectionName: string;
  companyId: string;
  onConnected?: () => void;
}

const WhatsAppConnection: React.FC<WhatsAppConnectionProps> = ({ 
  connectionId, 
  connectionName,
  companyId,
  onConnected 
}) => {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [status, setStatus] = useState<ConnectionStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Referencias para controlar intervalos
  const statusIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const qrAttemptCountRef = useRef(0);
  const maxQrAttempts = 10; // Máximo 10 intentos para obtener QR

  const API_BASE_URL = 'http://localhost:3011';

  // Limpiar intervalos
  const clearIntervals = useCallback(() => {
    if (statusIntervalRef.current) {
      clearInterval(statusIntervalRef.current);
      statusIntervalRef.current = null;
    }
  }, []);

  // Obtener QR Code con rate limiting
  const fetchQRCode = useCallback(async () => {
    if (qrAttemptCountRef.current >= maxQrAttempts) {
      console.log('🛑 Máximo de intentos de QR alcanzado');
      return;
    }

    qrAttemptCountRef.current++;
    
    try {
      console.log(`🔍 Intento ${qrAttemptCountRef.current}/${maxQrAttempts} - Obteniendo QR...`);
      
      const response = await fetch(
        `${API_BASE_URL}/api/connections/${connectionId}/qr/${companyId}`
      );
      const data = await response.json();
      
      if (data.success && data.data.qr_code) {
        setQrCode(data.data.qr_code);
        setError(null);
        console.log('✅ QR Code obtenido exitosamente');
        // Detener intentos de QR una vez obtenido
        qrAttemptCountRef.current = maxQrAttempts;
      } else {
        console.log(`❌ Intento ${qrAttemptCountRef.current}: No QR disponible`);
      }
    } catch (error) {
      console.error(`❌ Error en intento ${qrAttemptCountRef.current}:`, error);
    }
  }, [connectionId, companyId, API_BASE_URL]);

  // Polling para obtener el status de conexión - OPTIMIZADO
  const checkConnectionStatus = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/connections/${connectionId}/status/${companyId}`
      );
      const data = await response.json();
      
      if (data.success) {
        const newStatus = {
          connected: data.data.runtime_status?.connected || false,
          hasQR: data.data.runtime_status?.hasQR || false,
          connectionState: data.data.runtime_status?.connectionState || 'CLOSED',
          dbStatus: data.data.db_status,
          deviceInfo: data.data.runtime_status?.deviceInfo,
          battery: data.data.runtime_status?.battery,
          plugged: data.data.runtime_status?.plugged
        };
        
        setStatus(newStatus);
        
        // Lógica inteligente basada en el estado
        if (newStatus.dbStatus === 'CONNECTED' && newStatus.connected) {
          // ✅ CONECTADO - Reducir frecuencia de polling
          console.log('✅ WhatsApp conectado - Reduciendo polling a cada 10 segundos');
          clearIntervals();
          statusIntervalRef.current = setInterval(checkConnectionStatus, 10000);
          
          if (onConnected) {
            onConnected();
          }
          
        } else if (newStatus.dbStatus === 'CONNECTING') {
          // 🔄 CONECTANDO - Intentar obtener QR si no lo tenemos
          if (newStatus.hasQR && !qrCode && qrAttemptCountRef.current < maxQrAttempts) {
            console.log('🔄 Estado CONNECTING - Intentando obtener QR...');
            setTimeout(fetchQRCode, 2000); // Esperar 2 segundos antes de intentar
          }
          
          // Si lleva mucho tiempo en CONNECTING, mostrar mensaje especial
          if (!newStatus.hasQR) {
            console.log('⏳ WhatsApp reconectando después de escanear QR...');
          }
          
        } else if (newStatus.dbStatus === 'DISCONNECTED') {
          // ❌ DESCONECTADO - Limpiar QR y resetear
          setQrCode(null);
          qrAttemptCountRef.current = 0;
        }
      }
    } catch (error) {
      console.error('Error checking status:', error);
    }
  }, [connectionId, companyId, API_BASE_URL, onConnected, qrCode, fetchQRCode, clearIntervals]);

  // Conectar WhatsApp - OPTIMIZADO
  const connectWhatsApp = async () => {
    setLoading(true);
    setError(null);
    setQrCode(null);
    qrAttemptCountRef.current = 0; // Resetear contador
    
    try {
      console.log(`🔌 Iniciando conexión para ${connectionId}...`);
      
      const response = await fetch(
        `${API_BASE_URL}/api/connections/${connectionId}/connect/${companyId}`,
        { method: 'POST' }
      );
      
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Error iniciando conexión');
      }
      
      console.log('✅ Conexión iniciada exitosamente');
      
      // Estrategia de polling más inteligente
      setTimeout(checkConnectionStatus, 1000); // Verificar estado inmediatamente
      setTimeout(fetchQRCode, 3000); // Intentar QR después de 3 segundos
      setTimeout(fetchQRCode, 6000); // Segundo intento a los 6 segundos
      
    } catch (error: any) {
      console.error('❌ Error connecting:', error);
      setError(error.message || 'Error iniciando conexión WhatsApp');
    } finally {
      setLoading(false);
    }
  };

  // Desconectar WhatsApp
  const disconnectWhatsApp = async () => {
    setLoading(true);
    clearIntervals(); // Limpiar todos los intervalos
    
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/connections/${connectionId}/disconnect/${companyId}`,
        { method: 'POST' }
      );
      
      const result = await response.json();
      
      if (result.success) {
        setQrCode(null);
        setStatus(null);
        qrAttemptCountRef.current = 0;
      } else {
        setError(result.error || 'Error desconectando');
      }
    } catch (error: any) {
      console.error('Error disconnecting:', error);
      setError('Error desconectando WhatsApp');
    } finally {
      setLoading(false);
    }
  };

  // Configurar polling inicial basado en el estado actual
  useEffect(() => {
    const initializePolling = () => {
      checkConnectionStatus();
      
      // Determinar intervalo basado en el estado inicial - MÁS CONSERVADOR
      if (status?.dbStatus === 'CONNECTED') {
        // Si ya está conectado, polling muy poco frecuente
        statusIntervalRef.current = setInterval(checkConnectionStatus, 30000);
      } else if (status?.dbStatus === 'CONNECTING') {
        // Si está conectando, polling moderado
        statusIntervalRef.current = setInterval(checkConnectionStatus, 10000);
      } else {
        // Si no está conectado, polling normal
        statusIntervalRef.current = setInterval(checkConnectionStatus, 15000);
      }
    };

    initializePolling();

    // Cleanup al desmontar
    return () => {
      clearIntervals();
    };
  }, [checkConnectionStatus, clearIntervals]);

  // Limpiar intervalos cuando el estado cambia a conectado
  useEffect(() => {
    if (status?.dbStatus === 'CONNECTED' && status.connected) {
      // Cambiar a polling mucho menos frecuente
      clearIntervals();
      statusIntervalRef.current = setInterval(checkConnectionStatus, 60000); // 1 minuto
    }
  }, [status?.dbStatus, status?.connected, checkConnectionStatus, clearIntervals]);

  const getStatusColor = (dbStatus: string) => {
    switch (dbStatus) {
      case 'CONNECTED': return 'bg-green-500';
      case 'CONNECTING': return 'bg-yellow-500';
      case 'DISCONNECTED': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (dbStatus: string) => {
    switch (dbStatus) {
      case 'CONNECTED': return 'Conectado';
      case 'CONNECTING': return 'Conectando';
      case 'DISCONNECTED': return 'Desconectado';
      default: return 'Desconocido';
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            {connectionName}
          </span>
          {status && (
            <Badge 
              variant="secondary" 
              className={`${getStatusColor(status.dbStatus)} text-white`}
            >
              {getStatusText(status.dbStatus)}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Estado de conexión */}
        {status?.connected && status.deviceInfo && (
          <div className="space-y-2 p-3 bg-green-50 border border-green-200 rounded-md">
            <h4 className="font-medium text-green-800 flex items-center gap-2">
              <Wifi className="w-4 h-4" />
              WhatsApp Conectado
            </h4>
            <div className="text-sm text-green-700 space-y-1">
              <p><strong>Dispositivo:</strong> {status.deviceInfo.name}</p>
              <p><strong>Plataforma:</strong> {status.deviceInfo.platform}</p>
              <p><strong>Versión:</strong> {status.deviceInfo.version}</p>
              {status.battery && (
                <p className="flex items-center gap-1">
                  <Battery className="w-3 h-3" />
                  <strong>Batería:</strong> {status.battery}%
                  {status.plugged && <Plug className="w-3 h-3 text-green-600" />}
                </p>
              )}
            </div>
          </div>
        )}

        {/* QR Code */}
        {qrCode && status?.dbStatus === 'CONNECTING' && (
          <div className="space-y-3">
            <h4 className="font-medium text-center flex items-center justify-center gap-2">
              <QrCode className="w-4 h-4" />
              Escanea el código QR
            </h4>
            <div className="flex justify-center p-4 bg-white border rounded-lg">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrCode)}`}
                alt="WhatsApp QR Code"
                className="w-60 h-60 border"
                onError={(e) => {
                  console.error('❌ Error cargando imagen QR');
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.qr-text-fallback')) {
                    const textDiv = document.createElement('div');
                    textDiv.className = 'qr-text-fallback p-4 bg-gray-100 rounded text-xs break-all max-w-60';
                    textDiv.innerHTML = `<strong>QR no disponible como imagen</strong><br/><span class="text-gray-600">Escanea el QR desde la terminal del servidor</span>`;
                    parent.appendChild(textDiv);
                  }
                }}
                onLoad={() => {
                  console.log('✅ QR Code imagen cargada exitosamente');
                }}
              />
            </div>
            <p className="text-sm text-gray-600 text-center">
              1. Abre WhatsApp en tu teléfono<br/>
              2. Ve a Configuración {'>'} Dispositivos vinculados<br/>
              3. Toca "Vincular un dispositivo" y escanea este código
            </p>
          </div>
        )}

        {/* Estado de carga para QR */}
        {status?.dbStatus === 'CONNECTING' && !qrCode && (
          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            {qrAttemptCountRef.current < maxQrAttempts ? (
              <>
                <p className="text-yellow-700 text-sm">
                  ⏳ Generando código QR... 
                  <span className="text-xs ml-1">
                    (Intento {qrAttemptCountRef.current}/{maxQrAttempts})
                  </span>
                </p>
                <div className="w-full bg-yellow-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${(qrAttemptCountRef.current / maxQrAttempts) * 100}%` }}
                  ></div>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <p className="text-yellow-700 text-sm">
                  🔄 Finalizando conexión después de escanear QR...
                </p>
                <p className="text-xs text-yellow-600">
                  Esto puede tomar hasta 60 segundos. WhatsApp se está conectando y sincronizando.
                </p>
                <div className="w-full bg-yellow-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full animate-pulse w-full"></div>
                </div>
                <p className="text-xs text-yellow-600 font-medium">
                  ⚠️ No cierres esta ventana ni desconectes tu teléfono
                </p>
              </div>
            )}
          </div>
        )}

        {/* Botones de acción */}
        <div className="flex gap-2">
          {!status?.connected ? (
            <Button 
              onClick={connectWhatsApp}
              disabled={loading || status?.dbStatus === 'CONNECTING'}
              className="flex-1"
              variant="default"
            >
              {loading || status?.dbStatus === 'CONNECTING' ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Conectando...
                </>
              ) : (
                <>
                  <Wifi className="w-4 h-4 mr-2" />
                  Conectar
                </>
              )}
            </Button>
          ) : (
            <Button 
              onClick={disconnectWhatsApp}
              disabled={loading}
              variant="outline"
              className="flex-1"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Desconectando...
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 mr-2" />
                  Desconectar
                </>
              )}
            </Button>
          )}
        </div>

        {/* Estado de runtime - Solo en desarrollo */}
        {import.meta.env.MODE === 'development' && (
          <div className="text-xs text-gray-500 space-y-1 p-2 bg-gray-50 rounded">
            <p><strong>Estado BD:</strong> {status?.dbStatus || 'N/A'}</p>
            <p><strong>Estado WS:</strong> {status?.connectionState || 'N/A'}</p>
            <p><strong>Tiene QR:</strong> {status?.hasQR ? 'Sí' : 'No'}</p>
            <p><strong>QR en frontend:</strong> {qrCode ? 'Sí' : 'No'}</p>
            <p><strong>Intentos QR:</strong> {qrAttemptCountRef.current}/{maxQrAttempts}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WhatsAppConnection;