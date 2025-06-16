/* eslint-disable @typescript-eslint/no-explicit-any */
import logoExito from "../../../../../../../public/imgs/exito-logo.webp";
import logoJumbo from "../../../../../../../public/imgs/jumbo-logo.webp";
import logoAlkosto from "../../../../../../../public/imgs/alksoto-logo.webp";
import logoOlimpica from "../../../../../../../public/imgs/olimpica-logo.webp";
import { Skeleton } from "../../../../../../components/ui/skeleton";
import logoFalabella from "../../../../../../../public/imgs/falabella-logo.webp";
import { Info, Link } from "lucide-react";

interface CurrentPriceInfo {
  marketplace: string;
  seller: string;
  price: number;
  originalPrice: number | null;
  discount: number | null;
  lastUpdate: string;
  productUrl: string;
}

export function InfoProductPriceHistory({
  data,
  isLoading,
}: {
  data: any;
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-start w-full md:w-[25%] h-full bg-white rounded-lg gap-5 p-4 overflow-hidden">
      <div className="flex items-center gap-2 w-full">
        <div className="flex items-center justify-center p-1.5 rounded-lg bg-blue-100">
          <Info size={14} className="text-blue-500" />
        </div>
        <span className="text-xs text-gray-700">Información del Producto</span>
      </div>
      {isLoading ? (
        <Skeleton className="w-full h-48" />
      ) : (
        <img
          src={data?.productInfo?.imageUrl || "/placeholder-image.jpg"}
          alt={data?.productInfo?.productName || "Producto"}
          className="w-full h-48 object-center object-cover rounded-lg"
          draggable="false"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder-image.jpg";
          }}
        />
      )}
      <div className="w-full flex flex-col gap-4 items-start justify-start px-4 py-1.5">
        {isLoading ? (
          <Skeleton className="w-full h-8" />
        ) : (
          <p className="line-clamp-2 text-neutral-600 text-sm/5">
            {data?.productInfo?.productName || "Sin nombre"}
          </p>
        )}
        <div className="w-full flex items-center gap-4">
          {isLoading ? (
            <Skeleton className="w-16 h-4" />
          ) : (
            <>
              {data?.productInfo?.normalizedBrand && (
                <p className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 capitalize rounded-lg">
                  {data.productInfo.normalizedBrand}
                </p>
              )}
              {data?.productInfo?.normalizedModel && (
                <p className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-lg">
                  {data.productInfo.normalizedModel}
                </p>
              )}
            </>
          )}
        </div>
      </div>
      <div className="flex flex-wrap w-full gap-2.5 px-4">
        {data?.currentPrices?.map((price: CurrentPriceInfo, index: number) => (
          <div
            key={`${price.marketplace}-${price.seller}-${index}`}
            className={`flex items-center gap-3 px-2.5 py-1 ${
              price.marketplace.toLowerCase() === "olimpica"
                ? "bg-red-50 border-red-200"
                : price.marketplace.toLowerCase() === "falabella"
                  ? "bg-green-50 border-green-200"
                  : price.marketplace.toLowerCase() === "jumbo"
                    ? "bg-green-50 border-green-400"
                    : price.marketplace.toLowerCase() === "exito"
                      ? "bg-yellow-50 border-yellow-200"
                      : "bg-orange-50 border-orange-200"
            } rounded-lg border`}
          >
            {price.marketplace.toLowerCase() === "olimpica" ? (
              <img
                src={logoOlimpica}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            ) : price.marketplace.toLowerCase() === "falabella" ? (
              <img
                src={logoFalabella}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            ) : price.marketplace.toLowerCase() === "jumbo" ? (
              <img
                src={logoJumbo}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            ) : price.marketplace.toLowerCase() === "exito" ? (
              <img
                src={logoExito}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            ) : (
              <img
                src={logoAlkosto}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            )}
            <span className="text-xs text-gray-600 truncate max-w-[100px]">
              {price?.seller}
            </span>
            {price?.productUrl && (
              <a
                href={price.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                <Link
                  size={10}
                  className={`${
                    price.marketplace.toLowerCase() === "olimpica"
                      ? "text-red-500"
                      : price.marketplace.toLowerCase() === "falabella"
                        ? "text-green-500"
                        : price.marketplace.toLowerCase() === "jumbo"
                          ? "text-green-600"
                          : price.marketplace.toLowerCase() === "exito"
                            ? "text-yellow-500"
                            : "text-orange-500"
                  }`}
                />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
