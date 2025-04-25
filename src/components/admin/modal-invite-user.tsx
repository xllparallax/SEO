import { Mail } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { AlertCircle, Check, Mail, Send } from "lucide-react";
// import { InputText, Label } from "../ui/input";
// import { Modal } from "../ui/alert-dialog";

export function ModalInviteUser() {
  const [open, setOpen] = useState<boolean>(false);

  // const [email, setEmail] = useState("");
  // const [role, setRole] = useState("user");
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");
  // const [success, setSuccess] = useState(false);

  // const validateEmail = (email: string) => {
  //   const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   return regex.test(email);
  // };

  // const handleInvite = () => {
  //   setError("");

  //   if (!email.trim()) {
  //     setError("El correo electrónico es obligatorio.");
  //     return;
  //   }

  //   if (!validateEmail(email)) {
  //     setError("Por favor ingresa un correo electrónico válido.");
  //     return;
  //   }

  //   setLoading(true);

  //   setTimeout(() => {
  //     setLoading(false);
  //     setSuccess(true);

  //     setTimeout(() => {
  //       setSuccess(false);
  //       setOpen(false);
  //       setEmail("");
  //       setRole("user");
  //     }, 3000);
  //   }, 1500);
  // };

  // const handleClose = () => {
  //   setOpen(false);
  //   setEmail("");
  //   setRole("user");
  //   setError("");
  //   setSuccess(false);
  // };

  // const fadeInVariants = {
  //   hidden: { opacity: 0 },
  //   visible: { opacity: 1, transition: { duration: 0.4 } },
  // };

  return (
    <div>
      <Button
        onClick={() => setOpen(!open)}
        variant="outline"
        icon={<Mail size={14} />}
        className="text-xs px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 border-0 shadow-sm"
      >
        Invitar Usuario
      </Button>
      {/* <Modal
        open={open}
        onClose={() => setOpen(false)}
        className="h-auto w-96"
        // title="Invitar Usuario"
        description={
          <div className="w-full mt-4">
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  variants={fadeInVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex flex-col items-center justify-center py-8"
                >
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Check size={24} className="text-green-600" />
                  </div>
                  <h3 className="text-base font-medium text-gray-900 mb-1">
                    ¡Invitación enviada!
                  </h3>
                  <p className="text-sm text-gray-500 text-center">
                    Se ha enviado una invitación al correo {email}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  variants={fadeInVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex flex-col gap-4"
                >
                  <p className="text-xs text-neutral-500">
                    Ingresa el correo electrónico de la persona a invitar. El
                    usuario podrá acceder con su cuenta de Google.
                  </p>

                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col">
                      <Label>Correo electronico</Label>
                      <div className="relative">
                        <InputText
                          type="email"
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="correo@ejemplo.com"
                          className={`text-xs bg-gray-50 border-none ${error ? "border-red-300" : "border-gray-300"} rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
                        />
                        {error && (
                          <div className="absolute flex items-center justify-center inset-y-0 right-2 rounded-full">
                            <AlertCircle
                              size={20}
                              className="text-red-500 bg-red-100 p-0.5 rounded-full"
                            />
                          </div>
                        )}
                      </div>
                      {error && (
                        <p className="ml-2 mt-2 text-xs text-red-600">
                          {error}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col">
                      <Label>Rol</Label>
                      <select
                        id="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                      >
                        <option value="user">Usuario</option>
                        <option value="admin">Administrador</option>
                        <option value="viewer">Visor</option>
                      </select>
                      <p className="mt-1 text-xs text-gray-500">
                        Este rol definirá los permisos que tendrá el usuario en
                        la plataforma.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={handleClose}
                      className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Cancelar
                    </button>
                    <Button
                      onClick={handleInvite}
                      disabled={loading}
                      icon={loading ? undefined : <Send size={14} />}
                      className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      {loading ? (
                        <div className="flex items-center">
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Enviando...
                        </div>
                      ) : (
                        "Enviar invitación"
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        }
      ></Modal> */}
    </div>
  );
}
