import { Select } from "../../../../../components/ui/select";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FloatingLabelInput } from "../../../../../components/ui/floating-label-input";

export function FiltersContent() {
  const { t } = useTranslation();

  const [category, setCategory] = useState<string>("");
  const [typeContent, setTypeContent] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const handleTypeContentChange = (value: string) => {
    setTypeContent(value);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
  };

  const handleStatusChange = (value: string) => {
    setStatus(value);
  };

  return (
    <div className="flex items-center justify-between h-full w-full">
      <FloatingLabelInput
        label={t("seo:content.filters.input")}
        type="text"
        value=""
        onChange={() => {}}
        placeholder={t("seo:content.filters.placeholder")}
        error={undefined}
        className="w-72"
        disableAutocomplete={true}
      />
      <div className="flex items-center justify-center h-8 w-auto gap-4">
        <Select
          options={[
            {
              label: "Todos",
              value: "all",
            },
            {
              label: "Publicado",
              value: "published",
            },
          ]}
          value={typeContent}
          onChange={handleTypeContentChange}
          placeholder={t("seo:content.filters.selects.type_content")}
          className="w-42"
        />
        <Select
          options={[
            {
              label: "Todos",
              value: "all",
            },
            {
              label: "Publicado",
              value: "published",
            },
          ]}
          value={status}
          onChange={handleStatusChange}
          placeholder={t("seo:content.filters.selects.status")}
          className="w-42"
        />
        <Select
          options={[
            {
              label: "Todos",
              value: "all",
            },
            {
              label: "Publicado",
              value: "published",
            },
          ]}
          value={category}
          onChange={handleCategoryChange}
          placeholder={t("seo:content.filters.selects.category")}
          className="w-42"
        />
      </div>
    </div>
  );
}
