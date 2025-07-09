/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "@tanstack/react-router";
import CMRCard from "../../../../../../public/imgs/card_cmr.jpg";
import ExitoCard from "../../../../../../public/imgs/card_exito.png";
import OlimpicaLg from "../../../../../../public/imgs/olimpica-logo.webp";
import CodensaCard from "../../../../../../public/imgs/card_codensa.jpg";
import AlkostoCard from "../../../../../../public/imgs/card_alkosto.png";
import CencosudCard from "../../../../../../public/imgs/card_cencosud.avif";
import OlimpicaCard from "../../../../../../public/imgs/card_olimpica.png";
import { useState, useEffect, useRef } from "react";
import {
  X,
  Camera,
  ShoppingBag,
  ExternalLink,
  MoreHorizontal,
  ChevronDown,
  ChevronUp,
  Eye,
} from "lucide-react";

type CardPrice = {
  price: number;
  cardName: string;
  cardImageUrl?: string;
  savings: number;
};

type MarketplaceOffer = {
  lowestAvailablePrice: number | null;
  currency: string;
  extractionDate: string;
  productUrl: string;
  sellerName: string;
  imageUrl?: string;
  originalPrice?: number | null;
  currentPrice: number | null;
  discountPercentage?: string | null;
  cardPrices?: CardPrice[];
  priceOtrosMedios?: number | null;
  isAvailable?: boolean;
  lastSeenDate?: string;
  isCurrentPrice?: boolean;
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
  comparisonDate?: string;
}

export function ComparisonTable({
  products,
  isLoading,
  selectedMarketplaces,
  comparisonDate,
}: ComparisonTableProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [selectedOffers, setSelectedOffers] = useState<{
    productName: string;
    marketplace: string;
    mainOffer: MarketplaceOffer | null;
    otherOffers: MarketplaceOffer[];
  } | null>(null);

  const sidebarRef = useRef<HTMLDivElement>(null);

  const toggleCardExpansion = (cardId: string) => {
    setExpandedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  };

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
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

  const formatSellerName = (sellerName: string) => {
    if (!sellerName) return "";

    const cleanName = sellerName.replace(/[[\]"]/g, "");

    return cleanName.charAt(0).toUpperCase() + cleanName.slice(1).toLowerCase();
  };

  const formatCurrency = (value: number | null | undefined) => {
    if (value === null || value === undefined) return "No disponible";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "No disponible";
    const date = new Date(dateString + "T12:00:00");
    return date.toLocaleDateString("es-CO", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getCardImage = (cardPrice: any) => {
    if (cardPrice?.cardImageUrl) {
      return cardPrice.cardImageUrl;
    }

    const cardName = cardPrice?.cardName || cardPrice;
    if (!cardName) return null;

    const normalizedName = cardName.toUpperCase();

    switch (normalizedName) {
      case "TARJETA ÉXITO":
      case "TARJETA EXITO":
      case "ÉXITO":
      case "EXITO":
        return ExitoCard;
      case "TARJETA CENCOSUD":
      case "CENCOSUD":
        return CencosudCard;
      case "TARJETA OLÍMPICA":
      case "TARJETA OLIMPICA":
      case "OLÍMPICA":
      case "OLIMPICA":
        return OlimpicaCard;
      case "TARJETA CMR":
      case "CMR":
        return CMRCard;
      case "TARJETA CODENSA":
      case "CODENSA":
        return CodensaCard;
      case "TARJETA ALKOSTO":
      case "BANCO POPULAR":
      case "ALKOSTO":
        return AlkostoCard;
      default:
        return null;
    }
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

  const getLatestExtractionDate = () => {
    let latestDate: any = null;
    products?.forEach((product) => {
      Object.values(product.marketplaceOffers).forEach((offers) => {
        if (Array.isArray(offers)) {
          offers.forEach((offer) => {
            if (offer.extractionDate) {
              const date = new Date(offer.extractionDate);
              if (!latestDate || date > latestDate) {
                latestDate = date;
              }
            }
          });
        }
      });
    });

    if (latestDate) {
      return latestDate.toLocaleDateString("es-CO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }
    return "No disponible";
  };

  const MobileProductCard = ({ product }: { product: any }) => {
    const cardId = `product-${product.mappingId}`;
    const isExpanded = expandedCards.has(cardId);
    const availableMarketplaces = selectedMarketplaces.filter(
      (marketplace) => product.marketplaceOffers[marketplace]?.length > 0
    );

    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-center gap-3">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.productName}
                className="w-16 h-16 object-contain rounded-lg bg-gray-50 flex-shrink-0"
                draggable={false}
                loading="lazy"
              />
            ) : (
              <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Camera className="w-8 h-8 text-gray-300" />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <Link
                // @ts-expect-error TODO: fix this
                to={`/pricing/products/${product.mappingId}/price-history`}
                className="block"
              >
                <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-2 hover:text-indigo-600 transition-colors">
                  {product.productName}
                </h3>
              </Link>

              {product.priceRange.min && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-green-600 font-semibold">
                    Desde {formatCurrency(product.priceRange.min.price)}
                  </span>
                  {product.priceRange.max &&
                    product.priceRange.min.price !==
                      product.priceRange.max.price && (
                      <span className="text-gray-500">
                        - {formatCurrency(product.priceRange.max.price)}
                      </span>
                    )}
                </div>
              )}

              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm text-gray-500">
                  {availableMarketplaces.length} tienda
                  {availableMarketplaces.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>
        </div>

        {isExpanded && (
          <div className="p-4 space-y-4">
            {availableMarketplaces.map((marketplace) => {
              const offers = product.marketplaceOffers[marketplace];
              const bestOffer = offers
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
                    return a.lowestAvailablePrice - b.lowestAvailablePrice;
                  })[0]
                : null;

              if (!bestOffer) return null;

              const isOlimpica = marketplace === "olimpica";
              const hasMultipleOffers = offers && offers.length > 1;
              const isLowestPrice =
                bestOffer &&
                product.priceRange.min &&
                bestOffer.lowestAvailablePrice === product.priceRange.min.price;
              const isHighestPrice =
                bestOffer &&
                product.priceRange.max &&
                bestOffer.lowestAvailablePrice === product.priceRange.max.price;

              return (
                <div
                  key={marketplace}
                  className={`border rounded-lg p-3 ${
                    isOlimpica
                      ? "border-indigo-200 bg-indigo-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {isOlimpica && (
                        <img
                          src={OlimpicaLg}
                          className="w-5 h-5 rounded-full"
                          alt="Olimpica"
                        />
                      )}
                      <span
                        className={`text-sm font-medium capitalize ${
                          isOlimpica ? "text-indigo-700" : "text-gray-700"
                        }`}
                      >
                        {marketplace}
                      </span>
                      {isOlimpica && (
                        <span className="text-xs bg-indigo-100 px-2 py-0.5 rounded-full font-bold text-indigo-600">
                          Destacado
                        </span>
                      )}
                    </div>

                    <div className="flex gap-1">
                      {isLowestPrice && (
                        <span className="text-xs bg-green-100 px-2 py-0.5 rounded-full font-semibold text-green-600">
                          Mínimo
                        </span>
                      )}
                      {isHighestPrice && (
                        <span className="text-xs bg-red-100 px-2 py-0.5 rounded-full font-semibold text-red-600">
                          Máximo
                        </span>
                      )}
                    </div>
                  </div>

                  {bestOffer.isCurrentPrice === false && (
                    <div className="bg-amber-50 border border-amber-200 rounded-md px-2 py-1 mb-2">
                      <p className="text-xs text-amber-700">
                        <span className="font-semibold">
                          Sin oferta para este día
                        </span>
                        <br />
                        Último precio: {formatDate(bestOffer.extractionDate)}
                      </p>
                    </div>
                  )}

                  <div
                    className={`text-xl font-bold mb-2 ${
                      isLowestPrice
                        ? "text-green-600"
                        : isHighestPrice
                          ? "text-red-600"
                          : "text-gray-900"
                    } ${bestOffer.isCurrentPrice === false ? "opacity-60" : ""}`}
                  >
                    {formatCurrency(bestOffer.lowestAvailablePrice)}
                  </div>

                  {bestOffer.originalPrice &&
                    bestOffer.originalPrice !==
                      bestOffer.lowestAvailablePrice && (
                      <div className="mb-3">
                        {bestOffer.priceOtrosMedios &&
                          bestOffer.priceOtrosMedios !==
                            bestOffer.originalPrice && (
                            <div className="text-sm text-gray-600 mb-1">
                              {formatCurrency(bestOffer.priceOtrosMedios)}
                            </div>
                          )}
                        <div className="flex items-center gap-2">
                          {bestOffer.discountPercentage && (
                            <span className="text-xs px-2 py-1 bg-black text-white rounded font-semibold">
                              -{bestOffer.discountPercentage}%
                            </span>
                          )}
                          <span className="text-sm line-through text-gray-500">
                            {formatCurrency(bestOffer.originalPrice)}
                          </span>
                        </div>
                      </div>
                    )}

                  {bestOffer.cardPrices &&
                    bestOffer.cardPrices
                      .filter(
                        (cardPrice: any) =>
                          cardPrice.cardName?.trim() && cardPrice.price > 0
                      )
                      .map((cardPrice: any, index: number) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 bg-white rounded border border-gray-200 mb-2"
                        >
                          <div className="flex items-center gap-2">
                            {getCardImage(cardPrice) && (
                              <img
                                src={getCardImage(cardPrice)!}
                                alt={cardPrice.cardName}
                                className="w-auto h-5 object-contain rounded"
                                loading="lazy"
                                draggable={false}
                              />
                            )}
                            {/* <span className="text-xs text-gray-600">
                              {cardPrice.cardName}
                            </span> */}
                          </div>
                          <div className="flex flex-col items-end">
                            <span className="font-semibold text-sm">
                              {formatCurrency(cardPrice.price)}
                            </span>
                            {cardPrice.savings > 0 && (
                              <span className="text-xs text-green-600">
                                Ahorras {formatCurrency(cardPrice.savings)}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}

                  <div className="text-xs text-gray-600 mb-3">
                    <span className="font-medium">Vendedor:</span>{" "}
                    {formatSellerName(bestOffer.sellerName) || marketplace}
                  </div>

                  <div className="flex gap-2">
                    {bestOffer.productUrl && (
                      <a
                        href={bestOffer.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          isOlimpica
                            ? "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <ExternalLink size={14} />
                        Ver producto
                      </a>
                    )}

                    {hasMultipleOffers && (
                      <button
                        onClick={() => openSidebar(product, marketplace)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          isOlimpica
                            ? "bg-indigo-600 text-white hover:bg-indigo-700"
                            : "bg-gray-200"
                        }`}
                      >
                        <MoreHorizontal size={14} />+{offers.length - 1}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
          <div className="flex gap-2">
            <Link
              // @ts-expect-error ts-migrate(2769) FIXME: No overload matches this call.
              to={`/pricing/products/${product.mappingId}/price-history`}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors border border-gray-300"
            >
              <Eye size={16} />
              Ver historial
            </Link>
            <button
              onClick={() => toggleCardExpansion(cardId)}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isExpanded
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border border-indigo-200"
              }`}
            >
              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {isExpanded ? "Ocultar precios" : "Ver precios"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const marketplaceColumnWidth =
    selectedMarketplaces.length > 0
      ? `${100 / (selectedMarketplaces.length + 1)}%`
      : "auto";

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="flex flex-1 bg-white p-10 rounded-lg items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={26} className="text-gray-400 mx-auto mb-4" />
          <h3 className="text-md font-medium text-gray-600 mb-2">
            No hay productos seleccionados para comparar
          </h3>
          <p className="text-xs text-gray-500">
            Selecciona al menos un producto para iniciar la comparación.
          </p>
        </div>
      </div>
    );
  }

  if (isMobile) {
    return (
      <div className="relative flex flex-col flex-1">
        {/* Fecha de última extracción móvil */}
        <div className="bg-white rounded-t-lg px-4 py-2 mb-4 border-b border-gray-200">
          <p className="text-xs text-gray-500">
            <span className="font-medium">Última actualización:</span>{" "}
            <span className="text-gray-700">
              {comparisonDate
                ? formatDate(comparisonDate)
                : getLatestExtractionDate()}
            </span>
          </p>
        </div>

        <div className="space-y-4">
          {productsWithPriceComparison?.map((product, index) => (
            <MobileProductCard
              key={product.mappingId || index}
              product={product}
            />
          ))}
        </div>

        <>
          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/15 backdrop-blur-xs z-30"
            />
          )}
          <div
            className={`fixed top-0 right-0 h-full bg-white w-full max-w-sm shadow-xl z-30 transition-transform duration-300 transform ${
              sidebarOpen ? "translate-x-0" : "translate-x-full"
            } overflow-y-auto`}
            ref={sidebarRef}
          >
            {selectedOffers && (
              <div className="p-4 h-full flex flex-col">
                <div className="pb-4 border-b border-gray-200">
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-sm font-medium text-gray-700">
                      Más ofertas
                    </h3>
                    <button
                      onClick={() => setSidebarOpen(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={24} />
                    </button>
                  </div>
                  <h4 className="text-sm text-gray-900 font-medium line-clamp-2 mb-2">
                    {selectedOffers.productName}
                  </h4>
                  <p className="text-sm text-gray-500 capitalize">
                    Marketplace: {selectedOffers.marketplace}
                  </p>
                </div>

                <div className="py-4 flex-1 overflow-y-auto space-y-4">
                  {selectedOffers.mainOffer && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3">
                        Mejor oferta
                      </h4>
                      <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                        <div className="text-xl font-bold text-indigo-700 mb-2">
                          {formatCurrency(
                            selectedOffers.mainOffer.lowestAvailablePrice
                          )}
                        </div>

                        {selectedOffers.mainOffer.originalPrice &&
                          selectedOffers.mainOffer.originalPrice !==
                            selectedOffers.mainOffer.lowestAvailablePrice && (
                            <div className="mb-3">
                              {selectedOffers.mainOffer.priceOtrosMedios && (
                                <div className="text-sm text-gray-600 mb-1">
                                  {formatCurrency(
                                    selectedOffers.mainOffer.priceOtrosMedios
                                  )}
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                {selectedOffers.mainOffer
                                  .discountPercentage && (
                                  <span className="text-xs px-2 py-1 bg-black text-white rounded font-semibold">
                                    -
                                    {
                                      selectedOffers.mainOffer
                                        .discountPercentage
                                    }
                                    %
                                  </span>
                                )}
                                <span className="text-sm line-through text-gray-500">
                                  {formatCurrency(
                                    selectedOffers.mainOffer.originalPrice
                                  )}
                                </span>
                              </div>
                            </div>
                          )}

                        {selectedOffers.mainOffer.cardPrices &&
                          selectedOffers.mainOffer.cardPrices
                            .filter(
                              (cardPrice) =>
                                cardPrice.cardName?.trim() &&
                                cardPrice.price > 0
                            )
                            .map((cardPrice, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between p-2 bg-white rounded border mb-2"
                              >
                                <div className="flex items-center gap-2">
                                  {getCardImage(cardPrice) && (
                                    <img
                                      src={getCardImage(cardPrice)!}
                                      alt={cardPrice.cardName}
                                      className="w-auto h-5 object-contain rounded"
                                      loading="lazy"
                                      draggable={false}
                                    />
                                  )}
                                  {/* <span className="text-xs text-gray-600">
                                    {cardPrice.cardName}
                                  </span> */}
                                </div>
                                <div className="flex flex-col items-end">
                                  <span className="font-semibold text-sm">
                                    {formatCurrency(cardPrice.price)}
                                  </span>
                                  {cardPrice.savings > 0 && (
                                    <span className="text-xs text-green-600">
                                      Ahorras{" "}
                                      {formatCurrency(cardPrice.savings)}
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}

                        <div className="text-sm text-gray-600 mb-3">
                          <span className="font-medium">Vendedor:</span>{" "}
                          {formatSellerName(
                            selectedOffers.mainOffer.sellerName
                          ) || selectedOffers.marketplace}
                        </div>

                        {selectedOffers.mainOffer.productUrl && (
                          <a
                            href={selectedOffers.mainOffer.productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                          >
                            <ExternalLink size={16} />
                            Ver producto
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedOffers.otherOffers.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3">
                        Otras ofertas ({selectedOffers.otherOffers.length})
                      </h4>
                      <div className="space-y-3">
                        {selectedOffers.otherOffers.map((offer, idx) => (
                          <div
                            key={idx}
                            className="bg-gray-50 p-4 rounded-lg border border-gray-100"
                          >
                            <div className="text-lg font-semibold text-gray-900 mb-2">
                              {formatCurrency(offer.lowestAvailablePrice)}
                            </div>

                            {offer.originalPrice &&
                              offer.originalPrice !==
                                offer.lowestAvailablePrice && (
                                <div className="mb-3">
                                  {offer.priceOtrosMedios && (
                                    <div className="text-sm text-gray-600 mb-1">
                                      {formatCurrency(offer.priceOtrosMedios)}
                                    </div>
                                  )}
                                  <div className="flex items-center gap-2">
                                    {offer.discountPercentage && (
                                      <span className="text-xs px-2 py-1 bg-black text-white rounded font-semibold">
                                        -{offer.discountPercentage}%
                                      </span>
                                    )}
                                    <span className="text-sm line-through text-gray-500">
                                      {formatCurrency(offer.originalPrice)}
                                    </span>
                                  </div>
                                </div>
                              )}

                            {offer.cardPrices &&
                              offer.cardPrices
                                .filter(
                                  (cardPrice) =>
                                    cardPrice.cardName?.trim() &&
                                    cardPrice.price > 0
                                )
                                .map((cardPrice, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-2 bg-white rounded border mb-2"
                                  >
                                    <div className="flex items-center gap-2">
                                      {getCardImage(cardPrice) && (
                                        <img
                                          src={getCardImage(cardPrice)!}
                                          alt={cardPrice.cardName}
                                          className="w-auto h-4 object-contain rounded"
                                          loading="lazy"
                                          draggable={false}
                                        />
                                      )}
                                      {/* <span className="text-xs text-gray-600">
                                        {cardPrice.cardName}
                                      </span> */}
                                    </div>
                                    <div className="flex flex-col items-end">
                                      <span className="font-semibold text-sm">
                                        {formatCurrency(cardPrice.price)}
                                      </span>
                                      {cardPrice.savings > 0 && (
                                        <span className="text-xs text-green-600">
                                          Ahorras{" "}
                                          {formatCurrency(cardPrice.savings)}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))}

                            <div className="text-sm text-gray-600 mb-3">
                              <span className="font-medium">Vendedor:</span>{" "}
                              {formatSellerName(offer.sellerName) ||
                                selectedOffers.marketplace}
                            </div>

                            {offer.productUrl && (
                              <a
                                href={offer.productUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full px-3 py-2 border-2 border-gray-300 rounded-lg text-sm font-medium"
                              >
                                <ExternalLink size={16} />
                                Ver producto
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col flex-1">
      {/* Fecha de última extracción */}
      <div className="bg-white rounded-t-lg px-4 py-2 border-b border-gray-200">
        <p className="text-xs text-gray-500">
          <span className="font-medium">Última actualización de precios:</span>{" "}
          <span className="text-gray-700">
            {comparisonDate
              ? formatDate(comparisonDate)
              : getLatestExtractionDate()}
          </span>
        </p>
      </div>

      <div className="bg-white rounded-b-lg relative">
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
                            // @ts-expect-error TODO: fix this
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
                        {bestOffer && bestOffer.isAvailable !== false ? (
                          <div className="w-full flex flex-col items-start gap-3">
                            {/* Indicador si el precio no es de la fecha actual */}
                            {bestOffer.isCurrentPrice === false && (
                              <div className="w-full bg-amber-50 border border-amber-200 rounded-md px-2 py-1">
                                <p className="text-xs text-amber-700">
                                  <span className="font-semibold">
                                    Sin oferta para este día
                                  </span>
                                  <br />
                                  Último precio:{" "}
                                  {formatDate(bestOffer.extractionDate)}
                                </p>
                              </div>
                            )}
                            <div
                              className={`w-full flex items-center justify-between text-lg font-medium ${
                                isLowestPrice ? "text-green-500" : ""
                              } ${isHighestPrice ? "text-red-500" : ""} ${
                                bestOffer.isCurrentPrice === false
                                  ? "opacity-60"
                                  : ""
                              }`}
                            >
                              <p>
                                {formatCurrency(bestOffer.lowestAvailablePrice)}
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
                                    : bestOffer?.currentPrice !== 0
                                      ? null
                                      : bestOffer?.currentPrice !==
                                          bestOffer.originalPrice && (
                                          <span className="text-sm">
                                            {formatCurrency(
                                              bestOffer?.currentPrice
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
                                        bestOffer?.currentPrice ===
                                        bestOffer.originalPrice
                                          ? "text-sm"
                                          : "line-through text-gray-500 text-xs"
                                      }`}
                                    >
                                      {formatCurrency(bestOffer.originalPrice)}
                                    </span>
                                  </div>
                                </div>
                              )}
                            {bestOffer.cardPrices &&
                              bestOffer.cardPrices
                                .filter(
                                  (cardPrice) =>
                                    cardPrice.cardName &&
                                    cardPrice.cardName.trim() !== "" &&
                                    cardPrice.price > 0
                                )
                                .map((cardPrice, index) => (
                                  <div
                                    key={index}
                                    className="text-xs text-gray-600 flex items-center justify-between gap-2"
                                  >
                                    <div className="flex items-center gap-2">
                                      {getCardImage(cardPrice) && (
                                        <img
                                          src={getCardImage(cardPrice)!}
                                          loading="lazy"
                                          draggable="false"
                                          alt={cardPrice.cardName}
                                          className="w-auto h-4 object-cover object-center rounded"
                                        />
                                      )}
                                      {/* <span className="text-xs text-gray-500">
                                        {cardPrice.cardName}
                                      </span> */}
                                    </div>
                                    <div className="flex flex-col items-end">
                                      <span className="font-semibold text-gray-600">
                                        {formatCurrency(cardPrice.price)}
                                      </span>
                                      {cardPrice.savings > 0 && (
                                        <span className="text-xs text-green-600">
                                          -{formatCurrency(cardPrice.savings)}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                ))}

                            <div className="flex flex-col items-start text-xs gap-0.5">
                              <div className="font-medium text-gray-600">
                                Vendedor:
                              </div>
                              <div className="line-clamp-1 text-gray-500">
                                {formatSellerName(bestOffer.sellerName) ||
                                  marketplace}
                              </div>
                            </div>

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
                        ) : hasOffers &&
                          bestOffer &&
                          bestOffer.isAvailable === false ? (
                          <div className="flex flex-col items-center justify-center text-gray-400 gap-4 text-xs">
                            <ShoppingBag size={20} className="text-gray-300" />
                            <div className="flex flex-col gap-1 text-gray-500 text-center">
                              <p className="font-medium">
                                Temporalmente no disponible
                              </p>
                              <span className="text-[10px]">
                                Este marketplace sí vende el producto
                              </span>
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
                                  selectedOffers.mainOffer?.currentPrice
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
                              cardPrice.cardName &&
                              cardPrice.cardName.trim() !== "" &&
                              cardPrice.price > 0
                          )
                          .map((cardPrice, index) => (
                            <div
                              key={index}
                              className="flex text-xs text-gray-600 items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2">
                                {getCardImage(cardPrice) && (
                                  <img
                                    src={getCardImage(cardPrice)!}
                                    loading="lazy"
                                    draggable="false"
                                    alt={cardPrice.cardName}
                                    className="w-auto h-5 object-cover object-center rounded"
                                  />
                                )}
                                {/* <span className="text-xs text-gray-500">
                                  {cardPrice.cardName}
                                </span> */}
                              </div>
                              <div className="flex flex-col items-end">
                                <span className="font-semibold text-gray-600">
                                  {formatCurrency(cardPrice.price)}
                                </span>
                                {cardPrice.savings > 0 && (
                                  <span className="text-xs text-green-600">
                                    -{formatCurrency(cardPrice.savings)}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}

                      <div className="text-xs text-gray-600">
                        Vendedor:{" "}
                        {formatSellerName(
                          selectedOffers.mainOffer.sellerName
                        ) || selectedOffers.marketplace}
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
                                    {formatCurrency(offer.currentPrice)}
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
                                  cardPrice.cardName &&
                                  cardPrice.cardName.trim() !== "" &&
                                  cardPrice.price > 0
                              )
                              .map((cardPrice, index) => (
                                <div
                                  key={index}
                                  className="flex text-xs text-gray-600 items-center justify-between gap-2"
                                >
                                  <div className="flex items-center gap-2">
                                    {getCardImage(cardPrice) && (
                                      <img
                                        src={getCardImage(cardPrice)!}
                                        loading="lazy"
                                        draggable="false"
                                        alt={cardPrice.cardName}
                                        className="w-auto h-4 object-cover object-center rounded"
                                      />
                                    )}
                                    {/* <span className="text-xs text-gray-500">
                                      {cardPrice.cardName}
                                    </span> */}
                                  </div>
                                  <div className="flex flex-col items-end">
                                    <span className="font-semibold text-gray-600">
                                      {formatCurrency(cardPrice.price)}
                                    </span>
                                    {cardPrice.savings > 0 && (
                                      <span className="text-xs text-green-600">
                                        -{formatCurrency(cardPrice.savings)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}

                          <div className="text-xs text-gray-600">
                            Vendedor:{" "}
                            {formatSellerName(offer.sellerName) ||
                              selectedOffers.marketplace}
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
