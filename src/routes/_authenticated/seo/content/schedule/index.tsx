import { Modal } from "../../../../../components/ui/modal";
import { Banner } from "../../../../../components/ui/banner";
import { Button } from "../../../../../components/ui/button";
import { Section } from "../../../../../components/ui/section";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { createFileRoute } from "@tanstack/react-router";
import { ScheduleFormContent } from "./-components/schedule-form-content";
import { SchduleContentsTable } from "./-components/schedule-contents-table";
import { useGetScheduleContents } from "./-hooks/use-get-schedule-content";
import { Calendar, Clock, Sheet } from "lucide-react";
import { ScheduleContentsCalendar } from "./-components/calendar";

export const Route = createFileRoute("/_authenticated/seo/content/schedule/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { t } = useTranslation();

  const { schedules } = useGetScheduleContents();
  const [view, setView] = useState<"table" | "calendar">("table");

  return (
    <Section>
      <Banner
        title={t("seo:schedule.banner.title")}
        description={t("seo:schedule.banner.description")}
        bgBlur="blue"
      />
      {/* <div className="bg-linear-to-r rounded-xl from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <div className="w-full flex flex-col gap-3">
          <p className="text-2xl font-bold text-white">
            Programación de Contenidos
          </p>
          <span className="text-xs text-white font-semibold tracking-wide">
            Crea y programa tus cotenidos de forma automatizada
          </span>
        </div>
      </div> */}
      <div className="flex justify-center gap-5 w-full h-full ">
        <div className="flex flex-col flex-1 h-full gap-6 bg-white rounded-2xl p-6">
          <div className="flex flex-col w-full gap-4">
            <div className="w-full flex items-center justify-between gap-2">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-50 rounded-lg">
                  <Clock size={16} className="text-yellow-500" />
                </div>
                <p className="text-xs text-neutral-500">
                  Contenidos Programados
                </p>
              </div>
              <div className="flex items-center gap-4">
                <ScheduleContent />
                <div className="flex items-center justify-center h-8 w-auto">
                  <Button
                    variant="outline"
                    onClick={() => setView("table")}
                    className={`flex items-center justify-center h-full w-8 border ${
                      view === "table"
                        ? "bg-indigo-500 border-indigo-500 hover:bg-indigo-600"
                        : "bg-white border-gray-200 hover:bg-gray-50"
                    } rounded-l-lg rounded-r-none`}
                    aria-label="Cambiar a vista de grilla"
                  >
                    <Sheet
                      size={15}
                      className={`${
                        view === "table" ? "text-white" : "text-gray-700"
                      }`}
                      aria-hidden
                    />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setView("calendar")}
                    className={`flex items-center justify-center h-full w-8 border ${
                      view === "calendar"
                        ? "bg-indigo-500 border-indigo-500 hover:bg-indigo-600"
                        : "bg-white border-gray-200 hover:bg-gray-50"
                    } rounded-r-lg rounded-l-none`}
                    aria-label="Cambiar a vista de lista"
                  >
                    <Calendar
                      size={15}
                      className={`${
                        view === "calendar" ? "text-white" : "text-gray-700"
                      }`}
                      aria-hidden
                    />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col flex-1 w-full h-full">
            {view === "table" && <SchduleContentsTable data={schedules} />}
            {view === "calendar" && (
              <ScheduleContentsCalendar data={schedules} />
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

function ScheduleContent() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)} icon={<Calendar size={16} />}>
        Programar
      </Button>
      <Modal onClose={() => setOpen(false)} open={open}>
        <ScheduleFormContent />
      </Modal>
    </div>
  );
}
