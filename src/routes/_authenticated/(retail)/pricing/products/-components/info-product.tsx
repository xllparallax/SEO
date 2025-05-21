/* eslint-disable @typescript-eslint/no-explicit-any */
import logoExito from "../../../../../../../public/exito-logo.webp";
import logoJumbo from "../../../../../../../public/jumbo-logo.webp";
import logoAlkosto from "../../../../../../../public/alksoto-logo.webp";
import logoOlimpica from "../../../../../../../public/olimpica-logo.webp";
import logoFalabella from "../../../../../../../public/falabella-logo.webp";
import { Info, Link } from "lucide-react";
import { Skeleton } from "../../../../../../components/ui/skeleton";

interface OffersProps {
  currency: string;
  extractionDate: string;
  isOfficialSeller: boolean;
  marketplace: string;
  price: number;
  productUrl: string;
  seller: string;
}

export function InfoProductPriceHistory({
  data,
  isLoading,
}: {
  data: any;
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-start w-[20%] h-full bg-white rounded-lg gap-5 p-4 overflow-hidden">
      <div className="flex items-center gap-2 w-full">
        <div className="flex items-center justify-center p-1.5 rounded-lg bg-blue-100">
          <Info size={14} className="text-blue-500" />
        </div>
        <span className="text-xs text-gray-700">Información del Producto</span>
      </div>
      {isLoading ? (
        <Skeleton w="100%" h="14rem" />
      ) : (
        <img
          src={data?.productInfo?.imageUrl}
          alt={data?.productInfo?.productName}
          className="w-full h-48 object-center object-cover"
          draggable="false"
          loading="lazy"
        />
      )}
      <div className="w-full flex flex-col gap-4 items-start justify-start px-4 py-1.5">
        {isLoading ? (
          <Skeleton w="100%" h="2rem" />
        ) : (
          <p className="line-clamp-2 text-neutral-600 text-sm/5">
            {data?.productInfo?.productName}
          </p>
        )}
        <div className="w-full flex items-center gap-4">
          {isLoading ? (
            <Skeleton w="4rem" h="1rem" />
          ) : (
            <>
              <p className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 capitalize rounded-lg">
                {data?.productInfo?.normalizedBrand}
              </p>
              <p className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-lg">
                {data?.productInfo?.normalizedModel}
              </p>
            </>
          )}
        </div>
      </div>
      <div className="flex flex-wrap w-full gap-2.5 px-4">
        {data?.offers.map((offer: OffersProps) => (
          <div
            key={offer.seller}
            className={`flex items-center gap-3 px-2.5 py-1 ${
              offer.marketplace.toLowerCase() === "olimpica"
                ? "bg-red-50 border-red-200"
                : offer.marketplace.toLowerCase() === "falabella"
                ? "bg-green-50 border-green-200"
                : offer.marketplace.toLowerCase() === "jumbo"
                ? "bg-green-50 border-green-400"
                : offer.marketplace.toLowerCase() === "exito"
                ? "bg-yellow-50 border-yellow-200"
                : "bg-orange-50 border-orange-200"
            } rounded-lg`}
          >
            {offer.marketplace.toLowerCase() === "olimpica" ? (
              <img
                src={logoOlimpica}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            ) : offer.marketplace.toLowerCase() === "falabella" ? (
              <img
                src={logoFalabella}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            ) : offer.marketplace.toLowerCase() === "jumbo" ? (
              <img
                src={logoJumbo}
                className="w-3.5 h-3.5 rounded-full"
                loading="lazy"
                draggable={false}
              />
            ) : offer.marketplace.toLowerCase() === "exito" ? (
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
            <a
              href={offer?.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-600 truncate"
            >
              {offer?.seller}
            </a>
            <Link
              size={10}
              className={`${
                offer.marketplace.toLowerCase() === "olimpica"
                  ? "text-red-500"
                  : offer.marketplace.toLowerCase() === "falabella"
                  ? "text-green-500"
                  : offer.marketplace.toLowerCase() === "jumbo"
                  ? "text-green-600"
                  : offer.marketplace.toLowerCase() === "exito"
                  ? "text-yellow-500"
                  : "text-orange-500"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
