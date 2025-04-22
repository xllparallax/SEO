import { Section } from "../../../components/ui/section";
import { useState } from "react";
import { WizardBlog } from "../../../components/blogs/generate/wizard";
import { createFileRoute } from "@tanstack/react-router";
import { FormGenerateBlog } from "../../../components/blogs/generate/form-generate";

export interface Section {
  id: number;
  title: string;
}

export interface Content {
  sectionId: number;
  title: string;
}

export interface BlogProps {
  concept: string;
  keywords: string[];
  tone: string;
  language: "es" | "en";
  title: string;
  description: string;
  sections: Section[];
  contents: Content[];
}

export const Route = createFileRoute("/_layout/(blogs)/blogs/generate")({
  component: RouteComponent,
});

function RouteComponent() {
  const [blog, setBlog] = useState<BlogProps>({
    concept: "",
    keywords: [],
    tone: "",
    language: "es",
    title: "",
    description: "",
    sections: [],
    contents: [],
  });

  const [step, setStep] = useState(1);

  const handleOnChangeBlog = (
    event:
      | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | { name: string; value: string | string[] | Section[] | Content[] }
  ) => {
    if ("target" in event) {
      const { name, value } = event.target;
      setBlog((prev) => ({ ...prev, [name]: value }));
    } else {
      const { name, value } = event;
      setBlog((prev) => ({ ...prev, [name]: value }));
    }
  };
  return (
    <Section>
      <div className="flex items-start justify-center h-auto w-full gap-4">
        <WizardBlog step={step} setStep={setStep} />
        <FormGenerateBlog
          step={step}
          setStep={setStep}
          blog={blog}
          handleOnChangeBlog={handleOnChangeBlog}
        />
      </div>
    </Section>
  );
}
