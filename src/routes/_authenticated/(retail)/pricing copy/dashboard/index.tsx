import { motion } from "framer-motion";
import { createFileRoute } from "@tanstack/react-router";
import { TotalProductsCardPricing } from "./-components/total-products";
import { TotalSellersCardPricing } from "./-components/total-sellers";
import { TotalCategoriesPricing } from "./-components/total-categories";
import { CheapestMarketplacePricing } from "./-components/cheapest-marketplace-pricing";
import { CategoryPriceLineChart } from "./-components/category-price-chart";
import { DistributionMarketplacePricing } from "./-components/distribution-marketplace";
import { RecentProductsTablePricing } from "./-components/recent-products-table";
import { Section } from "../../../../../components/ui/section";

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing copy/dashboard/"
)({
  component: RouteComponent,
});

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const tableVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5,
      duration: 0.5,
    },
  },
};

function RouteComponent() {
  return (
    <Section>
      <div
        className="w-full h-full flex flex-col overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="h-full w-full flex flex-col gap-4 items-start justify-start">
          <div className="bg-linear-to-r rounded-xl from-indigo-500 to-indigo-600 w-full flex flex-col items-start justify-end gap-3 px-5 py-10">
            <div className="w-full flex flex-col gap-3">
              <p className="text-2xl font-bold text-white">Dashboard</p>
              <span className="text-xs text-white font-semibold tracking-wide">
                Conoce las estadísticas de tus productos.
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <motion.div
              className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants}>
                <TotalProductsCardPricing />
              </motion.div>
              <motion.div variants={itemVariants}>
                <TotalSellersCardPricing />
              </motion.div>
              <motion.div variants={itemVariants}>
                <TotalCategoriesPricing />
              </motion.div>
              <motion.div variants={itemVariants}>
                <CheapestMarketplacePricing />
              </motion.div>
            </motion.div>

            <motion.div
              className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <motion.div
                className="h-[300px]"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
              >
                <CategoryPriceLineChart />
              </motion.div>
              <motion.div
                className="h-[300px]"
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 }}
              >
                <DistributionMarketplacePricing />
              </motion.div>
            </motion.div>

            <motion.div
              className="w-full"
              variants={tableVariants}
              initial="hidden"
              animate="visible"
            >
              <RecentProductsTablePricing />
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
}
