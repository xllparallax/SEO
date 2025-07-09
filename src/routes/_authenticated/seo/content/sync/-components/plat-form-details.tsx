import type { Platform } from "..";
import { Button } from "../../../../../../components/ui/button";
import { Info, Save } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FloatingLabelInput } from "../../../../../../components/ui/floating-label-input";
import { useEffect, useState } from "react";

interface PlatformDetailsProps {
  platform: Platform | null;
}

export function PlatformDetails({ platform }: PlatformDetailsProps) {
  const { t } = useTranslation();

  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (platform) {
      const initialData: Record<string, string> = {};
      platform.configSchema.required.forEach((field) => {
        initialData[field] = "";
      });
      setFormData(initialData);
      setErrors({});
    }
  }, [platform]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    platform?.configSchema.required.forEach((field) => {
      if (!formData[field] || formData[field].trim() === "") {
        newErrors[field] = t("common:error.required", { label: field });
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getFieldLabel = (field: string): string => {
    const labels: Record<string, string> = {
      accountName: t("seo:sync.details.labels.accountName"),
      appKey: t("seo:sync.details.labels.appKey"),
      appToken: t("seo:sync.details.labels.appToken"),
      siteUrl: t("seo:sync.details.labels.siteUrl"),
      apiKey: t("seo:sync.details.labels.apiKey"),
      apiSecret: t("seo:sync.details.labels.apiSecret"),
      shopName: t("seo:sync.details.labels.shopName"),
    };
    return labels[field] || field;
  };

  const getFieldPlaceholder = (field: string): string => {
    const placeholders: Record<string, string> = {
      accountName: t("seo:sync.details.placeholders.accountName"),
      appKey: t("seo:sync.details.placeholders.appKey"),
      appToken: t("seo:sync.details.placeholders.appToken"),
      siteUrl: t("seo:sync.details.placeholders.siteUrl"),
      apiKey: t("seo:sync.details.placeholders.apiKey"),
      apiSecret: t("seo:sync.details.placeholders.apiSecret"),
      shopName: t("seo:sync.details.placeholders.shopName"),
    };
    return placeholders[field] || `Ingresa ${field}`;
  };

  if (!platform) {
    return (
      <div className="flex flex-col items-center justify-center min-h-80 h-full w-full gap-4">
        <Info size={40} className="text-gray-400 dark:text-gray-400" />
        <p className="text-center text-gray-400 dark:text-gray-400">
          {t("seo:sync.details.message")}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-[21.5rem] h-full w-full gap-8">
      <div className="flex flex-col gap-1.5 w-full items-start justify-start">
        <h3 className="text-sm font-bold dark:text-white">
          {t("seo:sync.details.title", { platformName: platform.name })}
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-300">
          {t("seo:sync.details.description", { platformName: platform.name })}
        </span>
      </div>

      <div className="w-full">
        <div className="flex flex-col gap-6">
          {platform?.configSchema.required.map((field) => {
            const fieldType =
              platform.configSchema.properties[field]?.type || "string";
            const isSecret =
              field.toLowerCase().includes("token") ||
              field.toLowerCase().includes("secret") ||
              field.toLowerCase().includes("key");

            return (
              <div key={field}>
                <FloatingLabelInput
                  label={getFieldLabel(field)}
                  type={isSecret ? "password" : "text"}
                  value={formData[field] || ""}
                  onChange={(e) => handleInputChange(field, e)}
                  placeholder={getFieldPlaceholder(field)}
                  error={errors[field]}
                  disableAutocomplete={true}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex items-center justify-end w-full">
        <Button size="sm" icon={<Save size={15} />}>
          Guardar
        </Button>
      </div>
    </div>
  );
}
