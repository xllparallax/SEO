// import React from "react";
// import { KeywordInputStep } from "./keyword";
// import { StepIndicator } from "./step-indicator";
// import { useContent } from "../-context";

// export function ContentGenerationFlow() {
//   const { currentStep, setCurrentStep } = useContent();

//   const steps = [
//     "Keyword Input",
//     "Content Type",
//     "Content Builder",
//     "Assets",
//     "Review & Publish",
//   ];

//   const renderCurrentStep = () => {
//     switch (currentStep) {
//       case 0:
//         return <KeywordInputStep />;
//       // case 1:
//       //   return <ContentRecommendationStep />;
//       // case 2:
//       //   return <ContentBuilderStep />;
//       // case 3:
//       //   return <AssetSelectionStep />;
//       // case 4:
//       //   return <ReviewAndPublishStep />;
//       // default:
//       //   return <KeywordInputStep />;
//     }
//   };

//   const handleStepClick = (step: number) => {
//     if (step <= currentStep) {
//       setCurrentStep(step);
//     }
//   };

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <StepIndicator
//         steps={steps}
//         currentStep={currentStep}
//         onStepClick={handleStepClick}
//       />
//       <div className="mt-6">{renderCurrentStep()}</div>
//     </div>
//   );
// }
