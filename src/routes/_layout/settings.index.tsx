import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import {
  Save,
  Bell,
  Globe,
  Lock,
  CreditCard,
  Database,
  AlertTriangle,
} from "lucide-react";

export const Route = createFileRoute("/_layout/settings/")({
  component: SettingsPage,
});

function SettingsPage() {
  const [activeTab, setActiveTab] = useState<
    "general" | "notifications" | "security" | "billing" | "integrations"
  >("general");

  return (
    <div className="py-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Configuración
          </h1>
          <p className="text-gray-600">
            Administra las preferencias y configuraciones de la plataforma
          </p>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Tabs sidebar */}
          <div className="w-full md:w-64 mb-6 md:mb-0 md:mr-8">
            <div className="bg-white rounded-lg border  border-gray-200 overflow-hidden">
              <button
                onClick={() => setActiveTab("general")}
                className={`w-full px-4 py-3 text-left flex items-center ${
                  activeTab === "general"
                    ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                    : "text-gray-700"
                }`}
              >
                <Globe
                  className={`w-5 h-5 mr-2 ${activeTab === "general" ? "text-blue-600" : "text-gray-500"}`}
                />
                General
              </button>
              {/* <button
                onClick={() => setActiveTab("notifications")}
                className={`w-full px-4 py-3 text-left flex items-center ${
                  activeTab === "notifications"
                    ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                    : "text-gray-700"
                }`}
              >
                <Bell
                  className={`w-5 h-5 mr-2 ${activeTab === "notifications" ? "text-blue-600" : "text-gray-500"}`}
                />
                Notificaciones
              </button> */}
              {/* <button
                onClick={() => setActiveTab('security')}
                className={`w-full px-4 py-3 text-left flex items-center ${
                  activeTab === 'security'
                    ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600'
                    : 'text-gray-700'
                }`}
              >
                <Lock
                  className={`w-5 h-5 mr-2 ${activeTab === 'security' ? 'text-blue-600' : 'text-gray-500'}`}
                />
                Seguridad
              </button> */}
              <button
                onClick={() => setActiveTab("billing")}
                className={`w-full px-4 py-3 text-left flex items-center ${
                  activeTab === "billing"
                    ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                    : "text-gray-700"
                }`}
              >
                <CreditCard
                  className={`w-5 h-5 mr-2 ${activeTab === "billing" ? "text-blue-600" : "text-gray-500"}`}
                />
                Facturación
              </button>
              <button
                onClick={() => setActiveTab("integrations")}
                className={`w-full px-4 py-3 text-left flex items-center ${
                  activeTab === "integrations"
                    ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                    : "text-gray-700"
                }`}
              >
                <Database
                  className={`w-5 h-5 mr-2 ${activeTab === "integrations" ? "text-blue-600" : "text-gray-500"}`}
                />
                Integraciones
              </button>
            </div>
          </div>

          {/* Content area */}
          <div className="flex-1">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              {activeTab === "general" && (
                <div className="p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Configuración General
                  </h2>

                  <div className="space-y-6">
                    <div className="border-b border-gray-200 pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Información de la plataforma
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre de la plataforma
                          </label>
                          <input
                            type="text"
                            defaultValue="NEBULA IA"
                            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            URL de la plataforma
                          </label>
                          <input
                            type="text"
                            defaultValue="https://nebulaia.com"
                            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Contacto de soporte
                          </label>
                          <input
                            type="email"
                            defaultValue="soporte@nebulaia.com"
                            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-b pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Configuración Regional
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Idioma predeterminado
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="es">Español</option>
                            <option value="en">English</option>
                            <option value="fr">Français</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Zona horaria
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="utc-3">
                              America/Argentina/Buenos_Aires (UTC-3)
                            </option>
                            <option value="utc-5">
                              America/Bogota (UTC-5)
                            </option>
                            <option value="utc+1">Europe/Madrid (UTC+1)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Formato de fecha
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="dd-mm-yyyy">DD-MM-YYYY</option>
                            <option value="mm-dd-yyyy">MM-DD-YYYY</option>
                            <option value="yyyy-mm-dd">YYYY-MM-DD</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Apariencia
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Tema
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="light">Claro</option>
                            <option value="dark">Oscuro</option>
                            <option value="system">Según sistema</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Color primario
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="blue">Azul</option>
                            <option value="purple">Morado</option>
                            <option value="pink">Rosa</option>
                            <option value="green">Verde</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
                      <Save className="w-4 h-4 mr-2" />
                      Guardar cambios
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Configuración de Seguridad
                  </h2>

                  <div className="space-y-6">
                    <div className="border-b pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Sesiones
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Tiempo de expiración de sesión
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="30m">30 minutos</option>
                            <option value="1h">1 hora</option>
                            <option value="4h">4 horas</option>
                            <option value="12h">12 horas</option>
                            <option value="24h">24 horas</option>
                          </select>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-gray-700">
                              Autenticación de dos factores (2FA)
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Aumenta la seguridad requiriendo un segundo factor
                              para iniciar sesión
                            </div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="border-b pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Contraseñas
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-gray-700">
                              Requerir contraseñas seguras
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Las contraseñas deben tener al menos 8 caracteres,
                              una mayúscula y un número
                            </div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              defaultChecked
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Frecuencia de cambio de contraseña
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="never">Nunca</option>
                            <option value="30d">Cada 30 días</option>
                            <option value="60d">Cada 60 días</option>
                            <option value="90d">Cada 90 días</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Acceso API
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-gray-700">
                              Habilitar acceso API
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Permite a aplicaciones de terceros interactuar con
                              la plataforma
                            </div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>

                        <div className="bg-yellow-50 p-4 rounded-md flex items-start">
                          <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-sm font-medium text-yellow-800">
                              Precaución con las claves API
                            </h4>
                            <p className="text-xs text-yellow-700 mt-1">
                              Las claves API permiten el acceso completo a tu
                              cuenta. Mantenlas seguras y nunca las compartas.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
                      <Save className="w-4 h-4 mr-2" />
                      Guardar cambios
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Configuración de Notificaciones
                  </h2>

                  <div className="space-y-6">
                    <div className="bg-yellow-50 p-4 rounded-md mb-6">
                      <p className="text-sm text-yellow-800">
                        Personaliza qué notificaciones recibes y cómo las
                        recibes.
                      </p>
                    </div>

                    <div className="border-b pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Email
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            Informes semanales
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              defaultChecked
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            Alertas de seguridad
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              defaultChecked
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            Actualizaciones de producto
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="border-b pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Plataforma
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            Notificaciones en tiempo real
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              defaultChecked
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            Alertas de actividad sospechosa
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              defaultChecked
                            />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            Recordatorios de tareas
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Frecuencia
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Resumen de notificaciones
                          </label>
                          <select className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                            <option value="immediately">Inmediatamente</option>
                            <option value="daily">Diariamente</option>
                            <option value="weekly">Semanalmente</option>
                            <option value="never">Nunca</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
                      <Save className="w-4 h-4 mr-2" />
                      Guardar cambios
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "billing" && (
                <div className="p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Configuración de Facturación
                  </h2>

                  <div className="space-y-6">
                    <div className="bg-blue-50 p-4 rounded-md mb-6">
                      <p className="text-sm text-blue-800">
                        Tu plan actual:{" "}
                        <span className="font-medium">Enterprise</span> (120
                        créditos/mes)
                      </p>
                    </div>

                    <div className="border-b pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Información de facturación
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre de la empresa
                          </label>
                          <input
                            type="text"
                            defaultValue="Restaurante Olímpica"
                            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            NIF/CIF
                          </label>
                          <input
                            type="text"
                            defaultValue="B12345678"
                            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Dirección de facturación
                          </label>
                          <textarea
                            defaultValue="Calle Ejemplo 123, 28001 Madrid, España"
                            className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Método de pago
                      </h3>
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded mr-3">
                              <CreditCard className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-800">
                                Tarjeta terminada en 4242
                              </div>
                              <div className="text-xs text-gray-500">
                                Expira: 12/2025
                              </div>
                            </div>
                          </div>
                          <button className="text-sm text-blue-600 font-medium">
                            Cambiar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 flex items-center">
                      <Save className="w-4 h-4 mr-2" />
                      Guardar cambios
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "integrations" && (
                <div className="p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Integraciones
                  </h2>

                  <div className="space-y-6">
                    <div className="border-b pb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Plataformas conectadas
                      </h3>
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="bg-green-100 p-2 rounded mr-3">
                              <Database className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-800">
                                Shopify
                              </div>
                              <div className="text-xs text-gray-500">
                                Conectado: 15 mar 2025
                              </div>
                            </div>
                          </div>
                          <button className="text-sm text-red-600 font-medium">
                            Desconectar
                          </button>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-md border flex border-gray-200 items-center justify-between">
                          <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded mr-3">
                              <Database className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-800">
                                WordPress
                              </div>
                              <div className="text-xs text-gray-500">
                                Conectado: 10 mar 2025
                              </div>
                            </div>
                          </div>
                          <button className="text-sm text-red-600 font-medium">
                            Desconectar
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Disponibles para conectar
                      </h3>
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="bg-gray-100 p-2 rounded mr-3">
                              <Database className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-800">
                                WooCommerce
                              </div>
                              <div className="text-xs text-gray-500">
                                Plataforma de e-commerce para WordPress
                              </div>
                            </div>
                          </div>
                          <button className="text-sm text-blue-600 font-medium">
                            Conectar
                          </button>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="bg-gray-100 p-2 rounded mr-3">
                              <Database className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-800">
                                PrestaShop
                              </div>
                              <div className="text-xs text-gray-500">
                                Plataforma de comercio electrónico
                              </div>
                            </div>
                          </div>
                          <button className="text-sm text-blue-600 font-medium">
                            Conectar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
