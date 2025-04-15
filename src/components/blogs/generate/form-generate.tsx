import { BlogProps } from "../../../routes/_layout/(blogs)/blogs.generate";
import { FormTitleBlog } from "./form-title";
import { FormConceptBlog } from "./form-concept";
import { FormDescriptionBlog } from "./form-description";

export function FormGenerateBlog({
  step,
  setStep,
  blog,
  handleOnChangeBlog,
}: {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  blog: BlogProps;
  handleOnChangeBlog: () => void;
}) {
  return (
    <div className="bg-white px-6 py-5 w-full h-full rounded-lg overflow-auto">
      {step === 1 && (
        <FormConceptBlog
          step={step}
          setStep={setStep}
          blog={blog}
          handleOnChangeBlog={handleOnChangeBlog}
        />
      )}
      {step === 2 && <FormTitleBlog step={step} setStep={setStep} />}
      {step === 3 && <FormDescriptionBlog step={step} setStep={setStep} />}
    </div>
  );
}
