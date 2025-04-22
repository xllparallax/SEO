import { motion } from "framer-motion";

interface ServiceProps {
  id: number;
  name: string;
  description: string;
  color: string;
  usagePercent: number;
}

interface ServiceCardProps {
  service: ServiceProps;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-lg relative overflow-hidden p-4">
      <div className="absolute -right-4 -top-4 h-16 w-16 opacity-10">
        <div
          className={`h-full w-full rounded-full bg-gradient-to-br ${service.color}`}
        />
      </div>

      <div className="flex flex-col gap-2.5 p-3">
        <h3 className="text-sm font-semibold text-neutral-900">
          {service.name}
        </h3>
        <p className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
          {service.description}
        </p>

        <div className="mt-auto">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Uso este mes
            </span>
            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
              {service.usagePercent}%
            </span>
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-700">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${service.usagePercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full rounded-full bg-gradient-to-r ${service.color}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
