import { BannerStep } from "./steps/step-banner";
import { ProductsStep } from "./steps/step-products";
import { useGeneration } from "../-context/generation-provaider";
import { InformationStep } from "./steps/step-information";
import { MessageCircleIcon } from "lucide-react";
import { GenerationNavigation } from "./generation-navigation";

export function GenerationContent() {
  const { currentStep, currentGeneration } = useGeneration();

  if (!currentGeneration) {
    return (
      <div className="flex items-center justify-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 h-[29rem] w-full text-center py-12 rounded-xl">
        <div className="flex flex-col items-center justify-center gap-5">
          <MessageCircleIcon size={35} className="text-gray-400" />
          <div className="flex flex-col gap-1 items-center justify-center">
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-400">
              Inicia tu generación
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Elige una generación o crea una nueva
            </p>
          </div>
        </div>
      </div>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case "information":
        return <InformationStep />;
      case "products":
        return <ProductsStep />;
      case "banner":
        return <BannerStep />;
      //   case "preview":
      //     return <PreviewStep />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-start justify-start ml-5">
      <div className="w-2/3 flex flex-col items-start justify-start gap-12">
        <div className="w-full min-h-[300px]">{renderStep()}</div>
        <GenerationNavigation />
      </div>
    </div>
  );
}
