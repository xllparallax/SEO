// import { BlogProps, Content, Section } from "..";
// import { FormConceptBlog } from "./form-concept";
// import { FormContentBlog } from "./form-content";
// import { FormDescriptionBlog } from "./form-description";
// import { FormSchemaBlog } from "./form-schema";
// import { FormTitleBlog } from "./form-title";

// export interface FormGenerateBlogProps {
//   step: number;
//   setStep: React.Dispatch<React.SetStateAction<number>>;
//   blog: BlogProps;
//   handleOnChangeBlog: (
//     event:
//       | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//       | { name: string; value: string | string[] | Section[] | Content[] }
//   ) => void;
// }

// export function FormGenerateBlog({
//   step,
//   setStep,
//   blog,
//   handleOnChangeBlog,
// }: FormGenerateBlogProps) {
//   return (
//     <div className="bg-white px-6 py-5 w-full h-full rounded-lg overflow-auto">
//       {step === 1 && (
//         <FormConceptBlog
//           step={step}
//           setStep={setStep}
//           blog={blog}
//           handleOnChangeBlog={handleOnChangeBlog}
//         />
//       )}
//       {step === 2 && (
//         <FormTitleBlog
//           blog={blog}
//           handleOnChangeBlog={handleOnChangeBlog}
//           step={step}
//           setStep={setStep}
//         />
//       )}
//       {step === 3 && (
//         <FormDescriptionBlog
//           blog={blog}
//           handleOnChangeBlog={handleOnChangeBlog}
//           step={step}
//           setStep={setStep}
//         />
//       )}
//       {step === 4 && (
//         <FormSchemaBlog
//           blog={blog}
//           handleOnChangeBlog={handleOnChangeBlog}
//           step={step}
//           setStep={setStep}
//         />
//       )}
//       {step === 5 && (
//         <FormContentBlog
//           blog={blog}
//           handleOnChangeBlog={handleOnChangeBlog}
//           step={step}
//           setStep={setStep}
//         />
//       )}
//     </div>
//   );
// }
