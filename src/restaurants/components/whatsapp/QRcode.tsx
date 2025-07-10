import { useEffect, useState } from "react";
import { X, Smartphone, Loader } from "lucide-react";
import QRCode from "qrcode";

interface QRModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectionSuccess: (connectionData: any) => void;
}

export function QRModal({
  isOpen,
  onClose,
  onConnectionSuccess,
}: QRModalProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "waiting" | "connecting" | "connected"
  >("waiting");

  useEffect(() => {
    if (isOpen) {
      generateQRCode();
    }
  }, [isOpen]);

  const generateQRCode = async () => {
    try {
      // Simulate WhatsApp connection URL - in real app this would come from your backend
      const connectionUrl = `whatsapp://web?code=${Math.random()
        .toString(36)
        .substring(7)}`;
      const qrUrl = await QRCode.toDataURL(connectionUrl, {
        width: 256,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      setQrCodeUrl(qrUrl);

      // Simulate connection process
      setTimeout(() => {
        setConnectionStatus("connecting");
        setIsConnecting(true);

        setTimeout(() => {
          setConnectionStatus("connected");
          setIsConnecting(false);
          onConnectionSuccess({
            id: Math.random().toString(36).substring(7),
            name: "WhatsApp Business",
            status: "connected",
            connectedAt: new Date(),
            phoneNumber: "+1234567890",
          });
          setTimeout(() => {
            onClose();
            setConnectionStatus("waiting");
          }, 2000);
        }, 3000);
      }, 5000);
    } catch (error) {
      console.error("Error generating QR code:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/15 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 cursor-pointer dark:text-gray-400"
        >
          <X size={20} />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Smartphone className="text-green-600" size={32} />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-400 mb-2">
            Conectar WhatsApp
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Escanea el código QR con tu teléfono para conectar WhatsApp Web
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            {qrCodeUrl && (
              <div className="relative">
                <img
                  src={qrCodeUrl}
                  alt="QR Code"
                  className="mx-auto rounded-lg"
                />
                {isConnecting && (
                  <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center rounded-lg">
                    <div className="text-center">
                      <Loader className="animate-spin mx-auto mb-2" size={32} />
                      <p className="text-sm text-gray-600">Conectando...</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center justify-center space-x-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  connectionStatus === "waiting"
                    ? "bg-gray-400"
                    : "bg-green-500"
                }`}
              ></div>
              <span className="dark:text-gray-200">
                1. Abre WhatsApp en tu teléfono
              </span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  connectionStatus === "connecting"
                    ? "bg-yellow-500"
                    : connectionStatus === "connected"
                    ? "bg-green-500"
                    : "bg-gray-400"
                }`}
              ></div>
              <span className="dark:text-gray-200">
                2. Toca Menú → WhatsApp Web
              </span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  connectionStatus === "connected"
                    ? "bg-green-500"
                    : "bg-gray-400"
                }`}
              ></div>
              <span className="dark:text-gray-200">
                3. Escanea este código QR
              </span>
            </div>
          </div>

          {connectionStatus === "connected" && (
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <p className="text-green-700 font-medium">¡Conexión exitosa!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
