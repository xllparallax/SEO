import { Option, Select } from "../../../../../components/ui/select";

export function QuantityProductsPricing({
  quantity,
  setQuantity,
}: {
  quantity: string;
  setQuantity: React.Dispatch<React.SetStateAction<string>>;
}) {
  const options: Option[] = [
    { value: "5", label: "5" },
    { value: "10", label: "10" },
    { value: "20", label: "20" },
    { value: "30", label: "30" },
    { value: "40", label: "40" },
    { value: "50", label: "50" },
  ];

  const handleChange = (value: string) => {
    setQuantity(parseInt(value, 10).toString());
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <span className="hidden md:block text-xs text-gray-700">
        Cantidad de items por página
      </span>
      <div className="bg-white rounded-md p-1">
        <Select
          options={options}
          value={quantity.toString()}
          onChange={handleChange}
          placeholder="Selecciona cantidad"
          className="w-12"
          width="w-12"
          showClearButton={false}
        />
      </div>
    </div>
  );
}
