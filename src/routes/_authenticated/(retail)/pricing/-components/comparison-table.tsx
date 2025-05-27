import { Link } from "@tanstack/react-router";
import CMRCard from "../../../../../../public/card_cmr.jpg";
import ExitoCard from "../../../../../../public/card_exito.png";
import OlimpicaLg from "../../../../../../public/olimpica-logo.webp";
import CodensaCard from "../../../../../../public/card_codensa.jpg";
import AlkostoCard from "../../../../../../public/card_alkosto.png";
import CencosudCard from "../../../../../../public/card_cencosud.avif";
import OlimpicaCard from "../../../../../../public/card_olimpica.png";
import { useState, useEffect, useRef } from "react";
import {
  X,
  Camera,
  ShoppingBag,
  ExternalLink,
  MoreHorizontal,
} from "lucide-react";

type CardPrice = {
  price: number;
  cardType: string;
  paymentMethodInfo: string;
  description?: string;
};

type MarketplaceOffer = {
  lowestAvailablePrice: number;
  currency: string;
  extractionDate: string;
  productUrl: string;
  sellerName: string;
  imageUrl?: string;
  originalPrice?: number;
  salePrice?: number;
  discountPercentage?: number;
  cardPrices?: CardPrice[];
  priceOtrosMedios?: number;
};

export type ComparisonProduct = {
  mappingId: string;
  productName: string;
  imageUrl?: string;
  marketplaceOffers: Record<string, MarketplaceOffer[]>;
};

interface ComparisonTableProps {
  products: ComparisonProduct[];
  isLoading: boolean;
  selectedMarketplaces: string[];
}

export function ComparisonTable({
  products,
  isLoading,
  selectedMarketplaces,
}: ComparisonTableProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedOffers, setSelectedOffers] = useState<{
    productName: string;
    marketplace: string;
    mainOffer: MarketplaceOffer | null;
    otherOffers: MarketplaceOffer[];
  } | null>(null);

  const sidebarRef = useRef<HTMLDivElement>(null);

  const openSidebar = (product: ComparisonProduct, marketplace: string) => {
    const offers = product.marketplaceOffers[marketplace];

    if (offers && offers.length > 0) {
      const sortedOffers = [...offers].sort((a, b) => {
        if (
          a.lowestAvailablePrice === null ||
          a.lowestAvailablePrice === undefined
        )
          return 1;
        if (
          b.lowestAvailablePrice === null ||
          b.lowestAvailablePrice === undefined
        )
          return -1;
        return a.lowestAvailablePrice - b.lowestAvailablePrice;
      });

      setSelectedOffers({
        productName: product.productName,
        marketplace,
        mainOffer: sortedOffers[0],
        otherOffers: sortedOffers.slice(1),
      });
      setSidebarOpen(true);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setSidebarOpen(false);
      }
    }

    if (sidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [sidebarOpen]);

  const formatCurrency = (value: number | null | undefined) => {
    if (value === null || value === undefined) return "No disponible";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const productsWithPriceComparison = products?.map((product) => {
    const allPrices: { price: number; marketplace: string }[] = [];

    Object.entries(product.marketplaceOffers).forEach(
      ([marketplace, offers]) => {
        if (offers && offers.length > 0) {
          const validPrices = offers
            .map((o) => o.lowestAvailablePrice)
            .filter((p) => p !== null && p !== undefined) as number[];

          if (validPrices.length > 0) {
            const bestPrice = Math.min(...validPrices);
            allPrices.push({ price: bestPrice, marketplace });
          }
        }
      }
    );

    allPrices.sort((a, b) => a.price - b.price);

    const minPrice = allPrices.length > 0 ? allPrices[0] : null;
    const maxPrice =
      allPrices.length > 0 ? allPrices[allPrices.length - 1] : null;

    return {
      ...product,
      priceRange: {
        min: minPrice,
        max: maxPrice,
      },
    };
  });

  const marketplaceColumnWidth =
    selectedMarketplaces.length > 0
      ? `${100 / (selectedMarketplaces.length + 1)}%`
      : "auto";

  return (
    <div className="relative flex flex-col flex-1">
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : products?.length === 0 || products === undefined ? (
        <div className="flex flex-1 bg-white p-10 rounded-lg items-center justify-center">
          <div>
            <ShoppingBag size={26} className="text-gray-400 mx-auto mb-4" />
            <h3 className="text-md font-medium text-gray-600 mb-2">
              No hay productos seleccionados para comparar
            </h3>
            <p className="text-xs text-gray-500">
              Selecciona al menos un producto para iniciar la comparación.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg relative">
          <div
            className="overflow-x-auto max-h-[600px] overflow-y-auto"
            style={{ scrollbarWidth: "none" }}
          >
            <table className="w-full border-collapse min-w-full table-fixed relative">
              <colgroup>
                <col width="25%" />
                {selectedMarketplaces?.map((_, idx) => (
                  <col key={idx} width={marketplaceColumnWidth} />
                ))}
              </colgroup>
              <thead className="sticky top-0 z-20">
                <tr className="bg-gray-50">
                  <th className="py-4 px-6 text-left text-xs font-medium text-gray-600 bg-gray-50 border-b border-gray-200">
                    Producto
                  </th>
                  {selectedMarketplaces?.map((marketplace, index) => (
                    <th
                      key={index}
                      className={`py-4 px-6 text-center text-xs capitalize font-medium border-l border-b border-gray-200 ${
                        marketplace === "olimpica"
                          ? "bg-indigo-50 text-indigo-600"
                          : "text-gray-600 bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-3">
                        {marketplace === "olimpica" && (
                          <img
                            src={OlimpicaLg}
                            className="w-5 h-5 rounded-full"
                            alt="Olimpica"
                          />
                        )}
                        {marketplace}{" "}
                        {marketplace === "olimpica" && (
                          <span className="text-xs bg-indigo-100 px-2 py-0.5 rounded-2xl ml-2 font-bold text-indigo-500">
                            Destacado
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {productsWithPriceComparison?.map((product, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="py-4 px-6 text-xs text-gray-700 border-r border-gray-200">
                      <div className="flex flex-col">
                        <div className="flex items-center mb-4">
                          {product.imageUrl ? (
                            <img
                              src={product?.imageUrl}
                              alt={product?.productName}
                              className="w-16 h-16 object-cover rounded mr-3"
                            />
                          ) : (
                            <div className="w-16 h-16 bg-gray-200 flex items-center justify-center rounded mr-3">
                              <Camera className="w-6 h-6 text-gray-300" />
                            </div>
                          )}
                          <div>
                            <Link
                              // @ts-expect-error ts-migrate(2769) FIXME: No overload matches this call.
                              to={`/pricing/products/${product?.mappingId}/price-history`}
                            >
                              <h3 className="text-xs font-medium line-clamp-2 hover:text-indigo-500 hover:underline">
                                {product?.productName}
                              </h3>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </td>

                    {selectedMarketplaces?.map((marketplace, idx) => {
                      const offers = product.marketplaceOffers[marketplace];

                      const hasOffers = offers && offers.length > 0;
                      const bestOffer = hasOffers
                        ? [...offers].sort((a, b) => {
                            if (
                              a.lowestAvailablePrice === null ||
                              a.lowestAvailablePrice === undefined
                            )
                              return 1;
                            if (
                              b.lowestAvailablePrice === null ||
                              b.lowestAvailablePrice === undefined
                            )
                              return -1;
                            return (
                              a.lowestAvailablePrice - b.lowestAvailablePrice
                            );
                          })[0]
                        : null;

                      const isOlimpica = marketplace === "olimpica";
                      const hasMultipleOffers = hasOffers && offers.length > 1;

                      const isLowestPrice =
                        bestOffer &&
                        product.priceRange.min &&
                        bestOffer.lowestAvailablePrice ===
                          product.priceRange.min.price;

                      const isHighestPrice =
                        bestOffer &&
                        product.priceRange.max &&
                        bestOffer.lowestAvailablePrice ===
                          product.priceRange.max.price;

                      return (
                        <td
                          key={idx}
                          className={`h-full p-3 text-center border-l border-gray-200 ${
                            isOlimpica ? "bg-indigo-50 shadow-inner" : ""
                          }`}
                        >
                          {bestOffer ? (
                            <div className="w-full flex flex-col items-start gap-3">
                              <div
                                className={`w-full flex items-center justify-between text-lg font-medium ${
                                  isLowestPrice ? "text-green-500" : ""
                                } ${isHighestPrice ? "text-red-500" : ""}`}
                              >
                                <p>
                                  {formatCurrency(
                                    bestOffer.lowestAvailablePrice
                                  )}
                                </p>
                                <div className="flex gap-1">
                                  {isLowestPrice && (
                                    <span className="text-[10px] bg-green-100 px-2 py-0.5 rounded-2xl font-semibold text-green-500">
                                      Mínimo
                                    </span>
                                  )}
                                  {isHighestPrice && (
                                    <span className="text-[10px] bg-red-100 px-2 py-0.5 rounded-2xl font-semibold text-red-500">
                                      Máximo
                                    </span>
                                  )}
                                </div>
                              </div>
                              {bestOffer.originalPrice &&
                                bestOffer.originalPrice !==
                                  bestOffer.lowestAvailablePrice && (
                                  <div className="w-full flex flex-col gap-1 items-start justify-start">
                                    {bestOffer?.priceOtrosMedios
                                      ? bestOffer.priceOtrosMedios !==
                                          bestOffer.originalPrice && (
                                          <span className="text-sm">
                                            {formatCurrency(
                                              bestOffer.priceOtrosMedios
                                            )}
                                          </span>
                                        )
                                      : bestOffer?.salePrice !== 0
                                        ? null
                                        : bestOffer?.salePrice !==
                                            bestOffer.originalPrice && (
                                            <span className="text-sm">
                                              {formatCurrency(
                                                bestOffer?.salePrice
                                              )}
                                            </span>
                                          )}
                                    <div className="flex items-center gap-2">
                                      {bestOffer.discountPercentage && (
                                        <span className="text-[10px] px-1 py-0.5 bg-black/50 font-semibold text-white rounded-sm">
                                          {bestOffer.discountPercentage}%
                                        </span>
                                      )}
                                      <span
                                        className={`${
                                          bestOffer?.salePrice ===
                                          bestOffer.originalPrice
                                            ? "text-sm"
                                            : "line-through text-gray-500 text-xs"
                                        }`}
                                      >
                                        {formatCurrency(
                                          bestOffer.originalPrice
                                        )}
                                      </span>
                                    </div>
                                  </div>
                                )}
                              {bestOffer.cardPrices &&
                                bestOffer.cardPrices
                                  .filter(
                                    (cardPrice) =>
                                      cardPrice.cardType &&
                                      cardPrice.cardType.trim() !== "" &&
                                      cardPrice.paymentMethodInfo &&
                                      cardPrice.paymentMethodInfo.trim() !== ""
                                  )
                                  .map((cardPrice, index) => (
                                    <div
                                      key={index}
                                      className="text-xs text-gray-600 flex items-center justify-between gap-2"
                                    >
                                      {(() => {
                                        switch (cardPrice.cardType) {
                                          case "Tarjeta Éxito":
                                            return (
                                              <img
                                                src={ExitoCard}
                                                loading="lazy"
                                                draggable="false"
                                                alt="Tarjeta Éxito"
                                                className="w-auto h-6 object-cover object-center rounded"
                                              />
                                            );
                                          case "Tarjeta Cencosud":
                                            return (
                                              <img
                                                src={CencosudCard}
                                                loading="lazy"
                                                draggable="false"
                                                alt="Tarjeta Cencosud"
                                                className="w-auto h-4 object-cover object-center rounded"
                                              />
                                            );
                                          case "Tarjeta Olímpica":
                                            return (
                                              <img
                                                src={OlimpicaCard}
                                                loading="lazy"
                                                draggable="false"
                                                alt="Tarjeta Olímpica"
                                                className="w-auto h-4 object-cover object-center rounded"
                                              />
                                            );
                                          case "Tarjeta CMR":
                                            return (
                                              <img
                                                src={CMRCard}
                                                loading="lazy"
                                                draggable="false"
                                                alt="Tarjeta CMR"
                                                className="w-auto h-4 object-cover object-center rounded"
                                              />
                                            );
                                          case "Tarjeta Codensa":
                                            return (
                                              <img
                                                src={CodensaCard}
                                                loading="lazy"
                                                draggable="false"
                                                alt="Tarjeta Codensa"
                                                className="w-auto h-4 object-cover object-center rounded"
                                              />
                                            );
                                          case "Tarjeta Alkosto":
                                            return (
                                              <img
                                                src={AlkostoCard}
                                                loading="lazy"
                                                draggable="false"
                                                alt="Tarjeta Alkosto"
                                                className="w-auto h-4 object-cover object-center rounded"
                                              />
                                            );
                                          default:
                                            return null;
                                        }
                                      })()}
                                      <span className="font-semibold text-gray-600">
                                        {formatCurrency(cardPrice.price)}
                                      </span>
                                    </div>
                                  ))}

                              {/* Vendedor */}
                              <div className="flex flex-col items-start text-xs gap-0.5">
                                <div className="font-medium text-gray-600">
                                  Vendedor:
                                </div>
                                <div className="line-clamp-1 text-gray-500">
                                  {bestOffer.sellerName || marketplace}
                                </div>
                              </div>

                              {/* Enlaces y botones */}
                              <div className="flex flex-col w-full">
                                <div className="flex justify-between items-center">
                                  {bestOffer.productUrl && (
                                    <a
                                      href={bestOffer.productUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`text-xs mt-2 flex items-center gap-1 ${
                                        isOlimpica
                                          ? "text-indigo-600 hover:text-indigo-800"
                                          : "text-blue-600 hover:text-blue-800"
                                      }`}
                                    >
                                      Ver producto <ExternalLink size={12} />
                                    </a>
                                  )}

                                  {hasMultipleOffers && (
                                    <button
                                      onClick={() =>
                                        openSidebar(product, marketplace)
                                      }
                                      className={`text-xs mt-2 flex items-center gap-1 px-2 py-1 rounded-md ${
                                        isOlimpica
                                          ? "bg-indigo-50 text-indigo-500 hover:bg-indigo-100"
                                          : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                      }`}
                                      title="Ver más ofertas"
                                    >
                                      <MoreHorizontal size={14} />
                                      <span>{offers.length - 1}</span>
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center text-gray-400 gap-4 text-xs">
                              <ShoppingBag size={20} />
                              <div className="flex flex-col gap-1 text-gray-500">
                                <p>Producto no disponible</p>
                                <span>No hay datos para este marketplace</span>
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <>
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/15 backdrop-blur-xs z-30"
          ></div>
        )}
        <div
          className={`fixed top-0 right-0 h-full bg-white w-80 shadow-xl z-30 transition-transform duration-300 transform ${
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          } overflow-y-auto`}
          ref={sidebarRef}
        >
          {selectedOffers && (
            <div className="p-4 h-full flex flex-col">
              <div className="pb-4 border-b border-gray-200">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-xs font-medium text-gray-700">
                    Más ofertas
                  </h3>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={20} />
                  </button>
                </div>
                <h4 className="text-xs text-gray-700 font-medium line-clamp-2">
                  {selectedOffers.productName}
                </h4>
                <p className="text-xs text-gray-500 mt-1 capitalize">
                  Marketplace: {selectedOffers.marketplace}
                </p>
              </div>

              <div
                className="py-4 flex-1 overflow-y-auto"
                style={{ scrollbarWidth: "none" }}
              >
                {selectedOffers.mainOffer && (
                  <div className="mb-4">
                    <h4 className="text-xs font-medium text-gray-700 mb-2">
                      Mejor oferta
                    </h4>
                    <div className="flex flex-col gap-2.5 bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg text-indigo-700">
                          {formatCurrency(
                            selectedOffers.mainOffer.lowestAvailablePrice
                          )}
                        </span>
                      </div>
                      {selectedOffers.mainOffer.originalPrice &&
                        selectedOffers.mainOffer.originalPrice !==
                          selectedOffers.mainOffer.lowestAvailablePrice && (
                          <div className="w-full flex flex-col items-start justify-start gap-1.5">
                            {selectedOffers.mainOffer?.priceOtrosMedios ? (
                              <span className="text-sm">
                                {formatCurrency(
                                  selectedOffers.mainOffer?.priceOtrosMedios
                                )}
                              </span>
                            ) : (
                              <span className="text-sm">
                                {formatCurrency(
                                  selectedOffers.mainOffer?.salePrice
                                )}
                              </span>
                            )}
                            <div className="flex items-center gap-2">
                              {selectedOffers.mainOffer.discountPercentage && (
                                <span className="text-[10px] px-1 py-0.5 bg-black/50 font-semibold text-white rounded-sm">
                                  -{selectedOffers.mainOffer.discountPercentage}
                                  %
                                </span>
                              )}
                              <span className="text-xs line-through">
                                {formatCurrency(
                                  selectedOffers.mainOffer.originalPrice
                                )}
                              </span>
                            </div>
                          </div>
                        )}

                      {selectedOffers?.mainOffer.cardPrices &&
                        selectedOffers?.mainOffer.cardPrices
                          .filter(
                            (cardPrice) =>
                              cardPrice.cardType &&
                              cardPrice.cardType.trim() !== "" &&
                              cardPrice.paymentMethodInfo &&
                              cardPrice.paymentMethodInfo.trim() !== ""
                          )
                          .map((cardPrice, index) => (
                            <div
                              key={index}
                              className="flex text-xs text-gray-600 items-center justify-start gap-2 "
                            >
                              {(() => {
                                switch (cardPrice.cardType) {
                                  case "Tarjeta Éxito":
                                    return (
                                      <img
                                        src={ExitoCard}
                                        loading="lazy"
                                        draggable="false"
                                        alt="Tarjeta Éxito"
                                        className="w-auto h-5 object-cover object-center rounded"
                                      />
                                    );
                                  case "Tarjeta Cencosud":
                                    return (
                                      <img
                                        src={CencosudCard}
                                        loading="lazy"
                                        draggable="false"
                                        alt="Tarjeta Cencosud"
                                        className="w-auto h-4 object-cover object-center rounded"
                                      />
                                    );
                                  case "Tarjeta Olímpica":
                                    return (
                                      <img
                                        src={OlimpicaCard}
                                        loading="lazy"
                                        draggable="false"
                                        alt="Tarjeta Olímpica"
                                        className="w-auto h-4 object-cover object-center rounded"
                                      />
                                    );
                                  case "Tarjeta CMR":
                                    return (
                                      <img
                                        src={CMRCard}
                                        loading="lazy"
                                        draggable="false"
                                        alt="Tarjeta CMR"
                                        className="w-auto h-4 object-cover object-center rounded"
                                      />
                                    );
                                  case "Tarjeta Codensa":
                                    return (
                                      <img
                                        src={CodensaCard}
                                        loading="lazy"
                                        draggable="false"
                                        alt="Tarjeta Codensa"
                                        className="w-auto h-4 object-cover object-center rounded"
                                      />
                                    );
                                  case "Tarjeta Alkosto":
                                    return (
                                      <img
                                        src={AlkostoCard}
                                        loading="lazy"
                                        draggable="false"
                                        alt="Tarjeta Alkosto"
                                        className="w-auto h-4 object-cover object-center rounded"
                                      />
                                    );
                                  default:
                                    return null;
                                }
                              })()}
                              <span className="font-semibold text-gray-600">
                                {formatCurrency(cardPrice.price)}
                              </span>
                            </div>
                          ))}

                      <div className="text-xs text-gray-600">
                        Vendedor:{" "}
                        {selectedOffers.mainOffer.sellerName ||
                          selectedOffers.marketplace}
                      </div>
                      {selectedOffers.mainOffer.productUrl && (
                        <a
                          href={selectedOffers.mainOffer.productUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-800"
                        >
                          Ver producto <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {selectedOffers.otherOffers.length > 0 ? (
                  <>
                    <h4 className="text-xs font-medium text-gray-700 mb-2">
                      Otras ofertas ({selectedOffers.otherOffers.length})
                    </h4>
                    <div className="flex flex-col gap-3">
                      {selectedOffers?.otherOffers?.map((offer, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100"
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-medium">
                              {formatCurrency(offer.lowestAvailablePrice)}
                            </span>
                          </div>
                          {offer.originalPrice &&
                            offer.originalPrice !==
                              offer.lowestAvailablePrice && (
                              <div className="w-full flex flex-col items-start justify-start gap-1.5">
                                {offer.priceOtrosMedios ? (
                                  <span className="text-sm">
                                    {formatCurrency(offer.priceOtrosMedios)}
                                  </span>
                                ) : (
                                  <span className="text-sm">
                                    {formatCurrency(offer.salePrice)}
                                  </span>
                                )}
                                <div className="flex items-center gap-2">
                                  {offer.discountPercentage && (
                                    <span className="text-[10px] px-1 py-0.5 bg-black/50 font-semibold text-white rounded-sm">
                                      -{offer.discountPercentage}%
                                    </span>
                                  )}
                                  <span className="text-xs line-through">
                                    {formatCurrency(offer.originalPrice)}
                                  </span>
                                </div>
                              </div>
                            )}

                          {offer.cardPrices &&
                            offer.cardPrices
                              .filter(
                                (cardPrice) =>
                                  cardPrice.cardType &&
                                  cardPrice.cardType.trim() !== "" &&
                                  cardPrice.paymentMethodInfo &&
                                  cardPrice.paymentMethodInfo.trim() !== ""
                              )
                              .map((cardPrice, index) => (
                                <div
                                  key={index}
                                  className="flex text-xs text-gray-600 items-center justify-start gap-2 "
                                >
                                  {(() => {
                                    switch (cardPrice.cardType) {
                                      case "Tarjeta Éxito":
                                        return (
                                          <img
                                            src={ExitoCard}
                                            loading="lazy"
                                            draggable="false"
                                            alt="Tarjeta Éxito"
                                            className="w-auto h-4 object-cover object-center rounded"
                                          />
                                        );
                                      case "Tarjeta Cencosud":
                                        return (
                                          <img
                                            src={CencosudCard}
                                            loading="lazy"
                                            draggable="false"
                                            alt="Tarjeta Cencosud"
                                            className="w-auto h-4 object-cover object-center rounded"
                                          />
                                        );
                                      case "Tarjeta Olímpica":
                                        return (
                                          <img
                                            src={OlimpicaCard}
                                            loading="lazy"
                                            draggable="false"
                                            alt="Tarjeta Olímpica"
                                            className="w-auto h-4 object-cover object-center rounded"
                                          />
                                        );
                                      case "Tarjeta CMR":
                                        return (
                                          <img
                                            src={CMRCard}
                                            loading="lazy"
                                            draggable="false"
                                            alt="Tarjeta CMR"
                                            className="w-auto h-4 object-cover object-center rounded"
                                          />
                                        );
                                      case "Tarjeta Codensa":
                                        return (
                                          <img
                                            src={CodensaCard}
                                            loading="lazy"
                                            draggable="false"
                                            alt="Tarjeta Codensa"
                                            className="w-auto h-4 object-cover object-center rounded"
                                          />
                                        );
                                      case "Tarjeta Alkosto":
                                        return (
                                          <img
                                            src={AlkostoCard}
                                            loading="lazy"
                                            draggable="false"
                                            alt="Tarjeta Alkosto"
                                            className="w-auto h-4 object-cover object-center rounded"
                                          />
                                        );
                                      default:
                                        return null;
                                    }
                                  })()}
                                  <span className="font-semibold text-gray-600">
                                    {formatCurrency(cardPrice.price)}
                                  </span>
                                </div>
                              ))}

                          <div className="text-xs text-gray-600">
                            Vendedor:{" "}
                            {offer.sellerName || selectedOffers.marketplace}
                          </div>
                          {offer.productUrl && (
                            <a
                              href={offer.productUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800"
                            >
                              Ver producto <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    No hay ofertas adicionales disponibles
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
