import { BannerStep } from "./steps/step-banner";
import { ProductsStep } from "./steps/step-products";
import { useGeneration } from "../-context/generation-provaider";
import { InformationStep } from "./steps/step-information";
import { MessageCircleIcon } from "lucide-react";
import { GenerationNavigation } from "./generation-navigation";
// import { motion, AnimatePresence } from "framer-motion";
import { PreviewStep } from "./steps/step-preview";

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

  // const pageVariants = {
  //   initial: {
  //     opacity: 0,
  //     x: 50,
  //     scale: 0.98,
  //   },
  //   in: {
  //     opacity: 1,
  //     x: 0,
  //     scale: 1,
  //   },
  //   out: {
  //     opacity: 0,
  //     x: -50,
  //     scale: 0.98,
  //   },
  // };

  // const pageTransition = {
  //   type: "tween",
  //   ease: "anticipate",
  //   duration: 0.4,
  // };

  const renderStep = () => {
    switch (currentStep) {
      case "information":
        return <InformationStep />;
      case "products":
        return <ProductsStep />;
      case "banner":
        return <BannerStep />;
      case "preview":
        return <PreviewStep />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-start justify-start ml-5">
      <div className="w-2/3 flex flex-col items-start justify-start gap-12">
        {/* <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full min-h-[300px]"
          > */}
        <div className="w-full min-h-[300px]">{renderStep()}</div>
        {/* </motion.div>

        </AnimatePresence> */}
        <GenerationNavigation />
      </div>
    </div>
  );
}
