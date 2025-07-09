import { useGeneration } from "../-context/generation-provaider";
import { GenerationStep } from "../-types";

const STEPS: GenerationStep[] = [
  "information",
  "products",
  "banner",
  "preview",
];

export function GenerationStepper() {
  const { currentStep, goToStep, currentGeneration } = useGeneration();

  if (!currentGeneration) return null;

  const currentStepIndex = STEPS.indexOf(currentStep);

  return (
    <nav className="w-full flex justify-between items-center mt-6">
      <div className="flex w-60 gap-2 sm:gap-4 px-4">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = step === currentStep;
          const canNavigate = index <= currentStepIndex;

          return (
            <button
              key={step}
              onClick={() => canNavigate && goToStep(step)}
              disabled={!canNavigate}
              className={`relative flex-1 h-1 rounded transition-all duration-300 group
                ${
                  isCompleted
                    ? "bg-blue-500 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-700"
                    : isCurrent
                      ? "bg-blue-500 translate-y-[-4px] shadow-md"
                      : canNavigate
                        ? "bg-gray-200 dark:bg-gray-300 hover:bg-gray-300"
                        : "bg-gray-200 dark:bg-gray-300 cursor-not-allowed"
                }
              `}
            ></button>
          );
        })}
      </div>
    </nav>
  );
}
