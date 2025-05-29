import React from "react";
import { CheckCircle, Circle, ArrowRight } from "lucide-react";

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  steps,
  currentStep,
  onStepClick,
}) => {
  return (
    <div className="w-full py-4">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isClickable = onStepClick && index <= currentStep;

          return (
            <React.Fragment key={index}>
              <div
                className={`flex flex-col items-center ${
                  isClickable ? "cursor-pointer" : ""
                }`}
                onClick={() => isClickable && onStepClick(index)}
              >
                <div
                  className={`
                  flex items-center justify-center w-10 h-10 rounded-full
                  ${isCompleted ? "bg-green-100 text-green-600" : ""}
                  ${
                    isCurrent
                      ? "bg-blue-100 text-blue-600 ring-2 ring-blue-600 ring-offset-2"
                      : ""
                  }
                  ${
                    !isCompleted && !isCurrent
                      ? "bg-gray-100 text-gray-400"
                      : ""
                  }
                  transition-all duration-200
                `}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <Circle className="w-6 h-6" />
                  )}
                </div>
                <span
                  className={`
                  mt-2 text-xs font-medium
                  ${isCompleted ? "text-green-600" : ""}
                  ${isCurrent ? "text-blue-600" : ""}
                  ${!isCompleted && !isCurrent ? "text-gray-500" : ""}
                `}
                >
                  {step}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`
                  flex-1 h-0.5 mx-2
                  ${index < currentStep ? "bg-green-500" : "bg-gray-200"}
                  transition-all duration-300
                `}
                >
                  <ArrowRight
                    className={`
                    w-4 h-4 relative top-[-8px] left-[calc(50%-8px)]
                    ${index < currentStep ? "text-green-500" : "text-gray-300"}
                  `}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
