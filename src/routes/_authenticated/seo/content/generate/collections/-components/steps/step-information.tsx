import { Plus } from "lucide-react";
import { Button } from "../../../../../../../../components/ui/button";
import { useTranslation } from "react-i18next";
import { useGenerationStep } from "../../-hooks/use-generation-step";
import { FloatingLabelInput } from "../../../../../../../../components/ui/floating-label-input";
import { useEffect, useState } from "react";
import { FloatingLabelTextarea } from "../../../../../../../../components/ui/floating-label-textarea";
import { DEFAULT_INFORMATION_DATA } from "../../-context/steps-contants";

export function InformationStep() {
  const { t } = useTranslation();
  const { formData, updateFormData } = useGenerationStep(
    "information",
    DEFAULT_INFORMATION_DATA
  );

  const [newKeyword, setNewKeyword] = useState("");
  const [newKeywordMeta, setNewKeywordMeta] = useState("");

  // const [newLink, setNewLink] = useState("");
  // const [newHyperlink, setNewHyperlink] = useState("");

  const normalizeToUrl = (text: string): string => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  };

  useEffect(() => {
    if (formData.title && !formData.isUrlManuallyEdited) {
      const normalizedUrl = normalizeToUrl(formData.title);
      if (normalizedUrl && normalizedUrl !== formData.url) {
        updateFormData({ url: normalizedUrl });
      }
    }
  }, [
    formData.title,
    formData.isUrlManuallyEdited,
    updateFormData,
    formData.url,
  ]);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    if (field === "url" && value !== normalizeToUrl(formData.title)) {
      updateFormData({
        [field]: value,
        isUrlManuallyEdited: true,
      });
    } else {
      updateFormData({ [field]: value });
    }
  };

  const addKeyword = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      newKeyword.trim() &&
      !formData.keywords_content?.includes(newKeyword.trim())
    ) {
      updateFormData({
        keywords_content: [
          ...(formData.keywords_content || []),
          newKeyword.trim(),
        ],
      });
      setNewKeyword("");
    }
  };

  const addKeywordMeta = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      newKeywordMeta.trim() &&
      !formData.keywords_meta_content?.includes(newKeywordMeta.trim())
    ) {
      updateFormData({
        keywords_meta_content: [
          ...(formData.keywords_meta_content || []),
          newKeywordMeta.trim(),
        ],
      });
      setNewKeywordMeta("");
    }
  };

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h2 className="text-2xl font-bold dark:text-white mb-2">
          {t("seo:generate.collections.steps.information.title")}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t("seo:generate.collections.steps.information.description")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FloatingLabelInput
            label={t("seo:generate.collections.steps.information.labels.title")}
            value={formData.title}
            onChange={(value: string) => handleInputChange("title", value)}
            placeholder={t(
              "seo:generate.collections.steps.information.labels.title"
            )}
            error={undefined}
            className="bg-white dark:bg-gray-800 rounded-md"
          />
          <FloatingLabelInput
            label={t(
              "seo:generate.collections.steps.information.labels.searchQuery"
            )}
            value={formData.searchQuery}
            onChange={(value: string) =>
              handleInputChange("searchQuery", value)
            }
            placeholder={t(
              "seo:generate.collections.steps.information.labels.searchQuery"
            )}
            error={undefined}
            className="bg-white dark:bg-gray-800 rounded-md"
          />

          <div className="relative">
            <FloatingLabelInput
              label={t("seo:generate.collections.steps.information.labels.url")}
              value={formData.url}
              onChange={(value: string) => handleInputChange("url", value)}
              placeholder={t(
                "seo:generate.collections.steps.information.labels.url"
              )}
              error={undefined}
              className="bg-white dark:bg-gray-800 rounded-md"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 h-full gap-6">
          <FloatingLabelTextarea
            label={t(
              "seo:generate.collections.steps.information.labels.textReference"
            )}
            value={formData.textReference}
            onChange={(value: string) =>
              handleInputChange("textReference", value)
            }
            placeholder={t(
              "seo:generate.collections.steps.information.labels.textReference"
            )}
            height="117px"
            className="bg-white dark:bg-gray-800 rounded-md col-span-2"
          />

          <div className="flex flex-col gap-6 col-span-1">
            <div className="relative flex flex-col gap-2">
              <FloatingLabelInput
                label={t(
                  "seo:generate.collections.steps.information.labels.keywordsContent"
                )}
                value={newKeyword}
                onChange={(value: string) => setNewKeyword(value)}
                placeholder={t(
                  "seo:generate.collections.steps.information.labels.keywordsContent"
                )}
                error={undefined}
                className="bg-white dark:bg-gray-800 rounded-md"
              />
              <Button
                type="button"
                onClick={addKeyword}
                className="absolute right-3 top-2.5 p-1.5 rounded-full"
              >
                <Plus size={14} />
              </Button>
            </div>
            <div className="relative flex flex-col gap-2">
              <FloatingLabelInput
                label={t(
                  "seo:generate.collections.steps.information.labels.keywordsMetaContent"
                )}
                value={newKeywordMeta}
                onChange={(value: string) => setNewKeywordMeta(value)}
                placeholder={t(
                  "seo:generate.collections.steps.information.labels.keywordsMetaContent"
                )}
                error={undefined}
                className="bg-white dark:bg-gray-800 rounded-md"
              />
              <Button
                type="button"
                onClick={addKeywordMeta}
                className="absolute right-3 top-2.5 p-1.5 rounded-full"
              >
                <Plus size={14} />
              </Button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 h-full gap-6">
          <FloatingLabelInput
            label={t("seo:generate.collections.steps.information.labels.links")}
            value={String(formData.links)}
            onChange={(value: string) => handleInputChange("links", value)}
            placeholder={t(
              "seo:generate.collections.steps.information.labels.links"
            )}
            error={undefined}
            className="bg-white dark:bg-gray-800 rounded-md"
          />
          <FloatingLabelInput
            label={t(
              "seo:generate.collections.steps.information.labels.hyperlinks"
            )}
            value={String(formData.hyperlinks)}
            onChange={(value: string) => handleInputChange("hyperlinks", value)}
            placeholder={t(
              "seo:generate.collections.steps.information.labels.hyperlinks"
            )}
            error={undefined}
            className="bg-white dark:bg-gray-800 rounded-md"
          />
        </div>
      </div>
    </div>
  );
}
