import { Button } from "../../../../../../../components/ui/button";
import { useGeneration } from "../-context/generation-provaider";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function GenerationNavigation() {
  const { nextStep, prevStep, canGoNext, canGoPrev } = useGeneration();

  return (
    <div className="w-full flex items-center justify-end gap-6">
      <div>
        {canGoPrev && (
          <Button
            onClick={prevStep}
            className="bg-white dark:bg-gray-800 rounded-full px-2.5 py-2"
          >
            <ChevronLeft size={15} />
          </Button>
        )}
      </div>

      <div className="flex items-center space-x-3">
        {canGoNext && (
          <Button
            onClick={nextStep}
            className="bg-white dark:bg-gray-800 rounded-full px-2.5 py-2"
          >
            <ChevronRight size={15} />
          </Button>
        )}
      </div>
    </div>
  );
}
