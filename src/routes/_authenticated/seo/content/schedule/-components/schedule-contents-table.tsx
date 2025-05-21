import { Trash2, Eye, Play, Loader2, CheckCircle, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as ScheduleServices from "../-services";
import { useAuth } from "../../../../../../context/auth";
import { SuccessNotification } from "../../../../../../components/ui/alerts";
import { Button } from "../../../../../../components/ui/button";
import { Modal } from "../../../../../../components/ui/modal";

type ScheduleContent = {
  title: string;
  category: string;
  status: string;
  contentId: string;
  scheduledFor: string;
  scheduleId: string;
};

export const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export function SchduleContentsTable({ data }: { data: ScheduleContent[] }) {
  const wsRef = useRef<WebSocket | null>(null);
  const [statusMap, setStatusMap] = useState<Record<string, string>>({});
  const { data: session } = useAuth();

  const userId = session?.user?.id;

  useEffect(() => {
    if (!userId) return;

    const ws = new WebSocket(
      "wss://nebula-server-843813356799.us-central1.run.app/ws"
    );

    wsRef.current = ws;

    ws.onopen = () => {
      console.log("✅ WebSocket conectado");
      ws.send(JSON.stringify({ type: "register", userId: userId }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.contentId && data.status) {
        setStatusMap((prev) => ({ ...prev, [data.contentId]: data.status }));
      }
    };

    ws.onerror = (err) => {
      console.error("⚠️ Error en WebSocket:", err);
    };

    ws.onclose = () => {
      console.log("🔌 Conexión WebSocket cerrada");
    };

    return () => ws.close();
  }, [userId]);

  const formatTime = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: any) => {
    const colors = {
      scheduled: "bg-amber-100 text-amber-700",
      draft: "bg-gray-100 text-gray-700",
      generated: "bg-emerald-100 text-emerald-700",
    };

    //@ts-ignore
    return colors[status] || colors.draft;
  };

  const getStatusText = (status: any) => {
    const texts = {
      scheduled: "Programado",
      draft: "Borrador",
      generated: "Generado",
    };

    //@ts-ignore
    return texts[status] || "Desconocido";
  };

  return (
    <div className="w-full h-full overflow-auto">
      <table className="w-full">
        <thead className="sticky top-0 bg-white border-b border-gray-300">
          <tr>
            <th className="text-left py-3 px-4 font-medium text-gray-700 text-xs uppercase tracking-wider">
              Título
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-700 text-xs uppercase tracking-wider">
              Categoría
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-700 text-xs uppercase tracking-wider">
              Estado
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-700 text-xs uppercase tracking-wider">
              Fecha Creación
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-700 text-xs uppercase tracking-wider">
              Fecha Publicación
            </th>
            <th className="text-left py-3 px-4 font-medium text-gray-700 text-xs uppercase tracking-wider">
              Hora
            </th>
            <th className="text-center py-3 px-4 font-medium text-gray-700 text-xs uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data?.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center py-8 text-gray-500">
                No hay blogs programados
              </td>
            </tr>
          ) : (
            data?.map((content, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-4">
                  <div className="text-sm font-medium text-gray-900">
                    {content?.title || "Sin título"}
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-gray-700">
                  {content?.category}
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      statusMap[content.contentId] === "started"
                        ? "bg-blue-100 text-blue-700"
                        : statusMap[content.contentId] === "finished"
                        ? "bg-green-100 text-green-700"
                        : getStatusColor(content.status)
                    }`}
                  >
                    {statusMap[content.contentId] === "started" ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Generando...
                      </>
                    ) : statusMap[content.contentId] === "finished" ? (
                      <>
                        <CheckCircle className="w-3 h-3" />
                        Generado
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3" />
                        {getStatusText(content.status)}
                      </>
                    )}
                  </span>
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">
                  {formatDate(content?.scheduledFor)}
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">
                  {formatDate(content?.scheduledFor)}
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">
                  {formatTime(content?.scheduledFor)}
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <ViewContent scheduleId={content.scheduleId} />
                    <DeleteSchedule scheduleId={content.scheduleId} />
                    <RunScheduleContent
                      scheduleId={content.scheduleId}
                      userId={userId}
                      disabled={content.status === "generated"}
                    />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export function DeleteSchedule({ scheduleId }: { scheduleId: string }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { mutateAsync: deleteSchedule, isPending } = useMutation({
    mutationKey: ["schedule-content", scheduleId],
    mutationFn: async () => {
      return await ScheduleServices.deleteSchedule(scheduleId);
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["schedules"] });

      const previousData = queryClient.getQueryData<any[]>(["schedules"]);

      queryClient.setQueryData<any[]>(["schedules"], (oldData) =>
        oldData?.filter((item) => item.scheduleId !== scheduleId)
      );

      return { previousData };
    },
    onError: (_, _vars, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["schedules"], context.previousData);
      }
    },
    onSuccess: () => {
      setOpen(false);
      SuccessNotification({ message: "Contenido eliminado exitosamente." });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  return (
    <div>
      <Button
        className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all border-none"
        onClick={() => setOpen(true)}
        variant="outline"
        icon={<Trash2 size={16} />}
      />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        className="w-full max-w-md p-6 rounded-xl bg-white shadow-lg"
      >
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-gray-800">
            ¿Estás seguro que deseas eliminar este contenido programado?
          </h2>
          <p className="text-sm text-gray-600">
            Esta acción no se puede deshacer. El contenido se eliminará
            permanentemente de la programación.
          </p>

          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancelar
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700 text-white"
              isLoading={isPending}
              onClick={() => deleteSchedule()}
            >
              Eliminar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function RunScheduleContent({
  scheduleId,
  userId,
  disabled,
}: {
  scheduleId: string;
  userId: string | undefined;
  disabled: boolean;
}) {
  const [open, setOpen] = useState(false);

  const { mutateAsync: runSchedule, isPending } = useMutation({
    mutationKey: ["schedule-content", scheduleId],
    mutationFn: async () => {
      if (!userId) return;

      return await ScheduleServices.runSchedule({ scheduleId, userId });
    },
    onSuccess: () => {
      setOpen(false);
      SuccessNotification({ message: "Contenido generado exitosamente." });
    },
  });

  return (
    <div>
      <Button
        disabled={disabled}
        className="p-1.5 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all border-none"
        onClick={() => setOpen(true)}
        variant="outline"
        icon={<Play size={16} />}
      />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        className="w-full max-w-md p-6 rounded-xl bg-white shadow-lg"
      >
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-gray-800">
            ¿Estás seguro que deseas generar este contenido programado?
          </h2>
          <p className="text-sm text-gray-600">
            Esta acción no se puede deshacer. El contenido se eliminará
            permanentemente de la programación.
          </p>

          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancelar
            </Button>
            <Button
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
              isLoading={isPending}
              onClick={() => runSchedule()}
            >
              Generar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function ViewContent({ scheduleId }: { scheduleId: string }) {
  const [open, setOpen] = useState(false);

  const { data: schedule, isLoading } = useQuery({
    queryKey: ["schedule-content", scheduleId],
    queryFn: async () => await ScheduleServices.getScheduleContent(scheduleId),
    enabled: open,
  });

  return (
    <div>
      <Button
        className="p-1.5 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all border-none"
        onClick={() => setOpen(true)}
        variant="outline"
        icon={<Eye size={16} />}
      />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        className="w-full h-[70%] max-w-3xl p-6 overflow-y-scroll"
      >
        {isLoading ? (
          <div className="text-center py-10">Cargando contenido...</div>
        ) : schedule ? (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">
              {schedule?.contentType} Programado
            </h1>
            <p className="text-muted-foreground">
              <strong>Fecha de ejecución:</strong>{" "}
              {new Date(schedule?.scheduledFor).toLocaleString()}
            </p>
            <div>
              <h2 className="text-xl font-semibold mb-2">Resumen</h2>
              <p>{schedule?.content?.description}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Dificultad: {schedule?.content?.difficulty} | Porciones:{" "}
                {schedule?.content?.portions?.content} | Tiempo:{" "}
                {schedule?.content?.time?.content}
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">Ingredientes</h2>
              <ul className="list-disc pl-5 space-y-1">
                {schedule?.content?.ingredients?.map((ing: any, i: number) => (
                  <li key={i}>
                    {ing?.quantity} de {ing?.ingredient}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">Preparación</h2>
              <ol className="list-decimal pl-5 space-y-2">
                {schedule?.content?.preparation?.steps?.map(
                  (step: any, i: number) => (
                    <li key={i}>
                      <strong>{step.title}:</strong>{" "}
                      {step.description.join(" ")}
                    </li>
                  )
                )}
              </ol>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">
                Información Nutricional
              </h2>
              <ul className="text-sm text-muted-foreground">
                <li>
                  Calorías:{" "}
                  {schedule?.content?.nutritionalInformation?.calories?.amount}{" "}
                  {schedule?.content?.nutritionalInformation?.calories?.unit}
                </li>
                <li>
                  Proteínas:{" "}
                  {schedule?.content?.nutritionalInformation?.proteins?.amount}{" "}
                  g
                </li>
                <li>
                  Grasas:{" "}
                  {schedule?.content?.nutritionalInformation?.fats?.amount} g
                </li>
                <li>
                  Carbohidratos:{" "}
                  {
                    schedule?.content?.nutritionalInformation?.carbohydrates
                      ?.amount
                  }{" "}
                  g
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="text-center py-10">No se encontró contenido.</div>
        )}
      </Modal>
    </div>
  );
}
