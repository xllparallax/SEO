import { Button } from "./button";
import { useState } from "react";
import { InputText } from "./input";
import { CollectionProps } from "../../collections/generate/types";
import { LinkIcon, Plus, X } from "lucide-react";

export function Hyperlink({
  collection,
  setCollection,
}: {
  collection: CollectionProps;
  setCollection: React.Dispatch<React.SetStateAction<CollectionProps>>;
}) {
  const [link, setLink] = useState<string>("http://");
  const [hyperlink, setHyperlink] = useState<string>("");

  const handleAdd = () => {
    if (!link || !hyperlink) return;

    const newLinks = [...collection.links, link];
    const newHyperlinks = [...collection.hyperLinks, hyperlink];

    setCollection({
      ...collection,
      links: newLinks,
      hyperLinks: newHyperlinks,
    });

    setLink("http://");
    setHyperlink("");
  };

  const handleRemove = (index: number) => {
    const newLinks = collection.links.filter((_, i) => i !== index);
    const newHyperlinks = collection.hyperLinks.filter((_, i) => i !== index);

    setCollection({
      ...collection,
      links: newLinks,
      hyperLinks: newHyperlinks,
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <InputText
          name="hyperLinks"
          value={hyperlink}
          className="border-none bg-gray-100 text-xs"
          placeholder="Agregar hyperlink..."
          onChange={(e) => setHyperlink(e.target.value)}
        />
        <InputText
          name="links"
          value={link}
          className="border-none bg-gray-100 text-xs"
          placeholder="Aregar link..."
          onChange={(e) => setLink(e.target.value)}
        />
        <Button
          onClick={handleAdd}
          className="px-2 py-2 bg-gray-50 hover:bg-gray-100 rounded-full border border-gray-200 cursor-pointer"
          aria-label="Agregar keyword"
        >
          <Plus size={17} className="text-gray-600" />
        </Button>
      </div>
      {collection.links.length > 0 && collection.hyperLinks.length > 0 && (
        <div className="flex flex-col gap-1 mt-2">
          {collection.links.map((linkItem, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-sm text-indigo-700 bg-indigo-50 rounded-full px-3 py-1"
            >
              <LinkIcon size={12} />
              <a
                href={linkItem}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-xs"
              >
                {collection.hyperLinks[index]}
              </a>
              <Button
                onClick={() => handleRemove(index)}
                className="ml-auto text-indigo-400 hover:text-indigo-600 p-1 rounded-full bg-transparent hover:bg-transparent"
              >
                <X size={14} />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
