import React from "react";
import { Check, Loader2 } from "lucide-react";

interface ContentStepperProps {
  steps: string[];
  activeStep: number;
  isLoading?: boolean;
}

export const ContentStepper: React.FC<ContentStepperProps> = ({
  steps,
  activeStep,
  isLoading,
}) => {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            {/* Step Circle */}
            <div className="relative flex flex-col items-center">
              <div
                className={`
                  w-10 h-10 flex items-center justify-center rounded-full
                  transition-colors duration-300
                  ${
                    index < activeStep
                      ? "bg-blue-600 text-white"
                      : index === activeStep
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-500"
                  }
                `}
              >
                {index < activeStep ? (
                  <Check className="h-5 w-5" />
                ) : index === activeStep && isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span
                className={`
                  absolute -bottom-7 w-max text-xs text-center
                  ${
                    index <= activeStep
                      ? "text-blue-600 font-medium"
                      : "text-gray-500"
                  }
                `}
              >
                {step}
              </span>
            </div>

            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <div
                className={`
                  flex-1 h-0.5 max-w-xs
                  ${index < activeStep ? "bg-blue-600" : "bg-gray-200"}
                `}
              ></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
