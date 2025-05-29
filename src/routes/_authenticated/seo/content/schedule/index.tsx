import { createFileRoute } from "@tanstack/react-router";
import { ScheduleFormContent } from "./-components/schedule-form-content";
import { ScheduleContents } from "./-components/schedule-contents";

export const Route = createFileRoute("/_authenticated/seo/content/schedule/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="p-6 flex-1 flex flex-col gap-4">
      <div className="bg-linear-to-r rounded-xl from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <div className="w-full flex flex-col gap-3">
          <p className="text-2xl font-bold text-white">
            Programación de Contenidos
          </p>
          <span className="text-xs text-white font-semibold tracking-wide">
            Crea y programa tus cotenidos de forma automatizada
          </span>
        </div>
      </div>
      <div className="flex justify-center gap-5 w-full h-full ">
        <ScheduleFormContent />
        <ScheduleContents />
      </div>
    </div>
  );
}
