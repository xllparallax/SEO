import { createFileRoute } from "@tanstack/react-router";
// import {
//   forwardRef,
//   HTMLAttributes,
//   SelectHTMLAttributes,
//   useEffect,
//   useState,
// } from "react";
// import { MdAdd, MdFilterList, MdRefresh } from "react-icons/md";
// import { format, parseISO } from "date-fns";
// import { Button } from "../../../components/ui/button";
// import { InputText } from "../../../components/ui/input";

export const Route = createFileRoute("/_admin/(tokens)/admin/tokens")({
  component: () => {
    return <div>hello</div>;
  },
});

// interface ToggleProps {
//   label?: string;
//   description?: string;
//   isChecked: boolean;
//   onChange: () => void;
//   disabled?: boolean;
// }

// const Toggle: React.FC<ToggleProps> = ({
//   label,
//   description,
//   isChecked,
//   onChange,
//   disabled = false,
// }) => {
//   return (
//     <div className="flex items-start">
//       <div className="flex items-center h-5">
//         <button
//           type="button"
//           className={`${
//             isChecked ? "bg-primary" : "bg-gray-200 dark:bg-dark-300"
//           } relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
//             disabled ? "opacity-50 cursor-not-allowed" : ""
//           }`}
//           role="switch"
//           aria-checked={isChecked}
//           onClick={disabled ? undefined : onChange}
//         >
//           <span
//             aria-hidden="true"
//             className={`${
//               isChecked ? "translate-x-5" : "translate-x-0"
//             } pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
//           ></span>
//         </button>
//       </div>
//       {(label || description) && (
//         <div className="ml-3 text-sm">
//           {label && (
//             <label className="font-medium text-gray-700 dark:text-gray-300">
//               {label}
//             </label>
//           )}
//           {description && (
//             <p className="text-gray-500 dark:text-gray-400">{description}</p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// interface CardProps extends HTMLAttributes<HTMLDivElement> {
//   padding?: "none" | "sm" | "md" | "lg";
//   gradient?: "none" | "primary" | "secondary" | "accent";
//   hover?: boolean;
//   bordered?: boolean;
// }

// const Card: React.FC<CardProps> = ({
//   children,
//   padding = "md",
//   gradient = "none",
//   hover = false,
//   bordered = false,
//   className = "",
//   ...props
// }) => {
//   const paddingClasses = {
//     none: "",
//     sm: "p-3",
//     md: "p-4",
//     lg: "p-6",
//   };

//   const gradientClasses = {
//     none: "bg-white dark:bg-dark-200",
//     primary: "bg-gradient-primary",
//     secondary: "bg-gradient-secondary",
//     accent: "bg-gradient-accent",
//   };

//   const hoverClass = hover
//     ? "transition-transform duration-300 hover:scale-105 hover:shadow-lg"
//     : "";

//   const borderClass =
//     bordered && gradient === "none"
//       ? "border border-light-400 dark:border-dark-300"
//       : "";

//   return (
//     <div
//       className={`card rounded-card shadow-card ${paddingClasses[padding]} ${gradientClasses[gradient]} ${hoverClass} ${borderClass} ${className}`}
//       {...props}
//     >
//       {children}
//     </div>
//   );
// };

// interface SelectOption {
//   value: string;
//   label: string;
// }

// interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
//   label?: string;
//   options: SelectOption[];
//   error?: string;
//   helper?: string;
//   fullWidth?: boolean;
//   icon?: React.ReactNode;
// }

// const Select = forwardRef<HTMLSelectElement, SelectProps>(
//   (
//     {
//       label,
//       options,
//       error,
//       helper,
//       fullWidth = true,
//       icon,
//       className = "",
//       ...props
//     },
//     ref
//   ) => {
//     const selectClasses = `input-field ${error ? "border-error focus:ring-error" : "border-gray-300 focus:ring-primary"} ${icon ? "pl-10" : ""} ${className}`;
//     const widthClass = fullWidth ? "w-full" : "";

//     return (
//       <div className={`form-group ${widthClass}`}>
//         {label && <label className="form-label">{label}</label>}
//         <div className="relative">
//           {icon && (
//             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-light dark:text-light-300">
//               {icon}
//             </div>
//           )}
//           <select ref={ref} className={selectClasses} {...props}>
//             {options.map((option) => (
//               <option key={option.value} value={option.value}>
//                 {option.label}
//               </option>
//             ))}
//           </select>
//         </div>
//         {helper && !error && <p className="form-helper">{helper}</p>}
//         {error && <p className="form-error">{error}</p>}
//       </div>
//     );
//   }
// );

// function RouteComponent() {
//   // const { language } = useLanguageStore();
//   // const { t } = useTranslation(language);
//   const {
//     transactions,
//     fetchTransactions,
//     isLoading,
//     openRechargeModal,
//     areTokensCumulative,
//     toggleTokensCumulative,
//   } = useTokensStore();

//   const [filteredTransactions, setFilteredTransactions] =
//     useState<TokenTransaction[]>(transactions);
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [filters, setFilters] = useState({
//     type: "all",
//     workspace: "all",
//     startDate: "",
//     endDate: "",
//   });

//   useEffect(() => {
//     fetchTransactions();
//   }, [fetchTransactions]);

//   useEffect(() => {
//     applyFilters();
//   }, [transactions, filters]);

//   const applyFilters = () => {
//     let filtered = [...transactions];

//     // Filter by type
//     if (filters.type !== "all") {
//       filtered = filtered.filter((tx) => tx.type === filters.type);
//     }

//     // Filter by workspace
//     if (filters.workspace !== "all") {
//       filtered = filtered.filter((tx) => tx.workspace === filters.workspace);
//     }

//     // Filter by date range
//     if (filters.startDate) {
//       const startDate = new Date(filters.startDate);
//       filtered = filtered.filter((tx) => new Date(tx.date) >= startDate);
//     }

//     if (filters.endDate) {
//       const endDate = new Date(filters.endDate);
//       endDate.setHours(23, 59, 59, 999); // End of day
//       filtered = filtered.filter((tx) => new Date(tx.date) <= endDate);
//     }

//     setFilteredTransactions(filtered);
//   };

//   const resetFilters = () => {
//     setFilters({
//       type: "all",
//       workspace: "all",
//       startDate: "",
//       endDate: "",
//     });
//   };

//   const handleFilterChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({ ...prev, [name]: value }));
//   };

//   const formatDate = (dateString: string) => {
//     try {
//       return format(parseISO(dateString), "MMM d, yyyy HH:mm");
//     } catch (error) {
//       return dateString;
//     }
//   };

//   const formatAmount = (amount: number) => {
//     return amount.toLocaleString();
//   };

//   const getStatusBadge = (status: string) => {
//     const statusClasses = {
//       completed:
//         "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
//       pending:
//         "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
//       failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
//     };

//     return (
//       <span
//         className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status as keyof typeof statusClasses]}`}
//       >
//         {status}
//       </span>
//     );
//   };

//   const getTypeBadge = (type: string) => {
//     const typeClasses = {
//       recharge: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
//       consumption:
//         "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
//     };

//     return (
//       <span
//         className={`px-2 py-1 text-xs font-medium rounded-full ${typeClasses[type as keyof typeof typeClasses]}`}
//       >
//         {type === "recharge" ? "rechargeType" : "consumptionType"}
//         {/* {type === "recharge" ? t("rechargeType") : t("consumptionType")} */}
//       </span>
//     );
//   };

//   // Get unique workspaces from transactions
//   const uniqueWorkspaces = Array.from(
//     new Set(transactions.map((tx) => tx.workspace))
//   );

//   return (
//     <div className="p-6">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2">
//         <div>
//           <h1 className="text-2xl font-bold">
//             tokenManagement
//             {/* {t("tokenManagement")} */}
//           </h1>
//           <p className="text-gray-600 dark:text-gray-400">
//             tokenHistory
//             {/* {t("tokenHistory")} */}
//           </p>
//         </div>

//         <div className="mt-2 md:mt-0 flex space-x-2">
//           <Button
//             icon={<MdFilterList size={16} />}
//             onClick={() => setIsFilterOpen(!isFilterOpen)}
//             variant="outline"
//           >
//             filterByDate
//           </Button>

//           <Button
//             icon={<MdAdd size={16} />}
//             onClick={() => openRechargeModal("")}
//           >
//             rechargeTokens
//           </Button>
//         </div>
//       </div>

//       {/* Filter Panel */}
//       {isFilterOpen && (
//         <Card className="mb-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <Select
//               label="transactionType"
//               name="type"
//               value={filters.type}
//               onChange={handleFilterChange}
//               options={[
//                 { value: "all", label: "all" },
//                 { value: "recharge", label: "rechargeType" },
//                 { value: "consumption", label: "consumptionType" },
//               ]}
//             />

//             <Select
//               label="transactionWorkspace"
//               name="workspace"
//               value={filters.workspace}
//               onChange={handleFilterChange}
//               options={[
//                 { value: "all", label: t("all") },
//                 ...uniqueWorkspaces.map((workspace) => ({
//                   value: workspace,
//                   label: workspace,
//                 })),
//               ]}
//             />

//             <InputText
//               label="startDate"
//               type="date"
//               name="startDate"
//               value={filters.startDate}
//               onChange={handleFilterChange}
//             />

//             <InputText
//               label="endDate"
//               type="date"
//               name="endDate"
//               value={filters.endDate}
//               onChange={handleFilterChange}
//             />
//           </div>

//           <div className="flex justify-end mt-4 space-x-2">
//             <Button variant="outline" onClick={resetFilters}>
//               resetFilter
//             </Button>
//             <Button onClick={applyFilters}>applyFilter</Button>
//           </div>
//         </Card>
//       )}

//       {/* <Card className="mb-4">
//         <h2 className="text-xl font-semibold mb-4">tokenRules</h2>

//         <Toggle
//           label="cumulativeTokens"
//           description="cumulativeTokensDescription"
//           isChecked={areTokensCumulative}
//           onChange={toggleTokensCumulative}
//         />
//       </Card> */}

//       <Card className="mb-4">
//         <h2 className="text-xl font-semibold mb-4">manualRecharge</h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           <Select
//             label="selectWorkspace"
//             options={[
//               { value: "", label: "selectWorkspace" },
//               ...WORKSPACES.map((workspace) => ({
//                 value: workspace.id,
//                 label: workspace.name,
//               })),
//             ]}
//             value=""
//             onChange={(e) => openRechargeModal(e.target.value)}
//           />

//           <div className="flex items-end">
//             <Button
//               icon={<MdAdd size={16} />}
//               onClick={() => openRechargeModal("")}
//               className="mb-4"
//             >
//               rechargeTokens
//             </Button>
//           </div>
//         </div>
//       </Card>

//       <Card>
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold">tokenHistory</h2>

//           <Button
//             variant="outline"
//             icon={
//               <MdRefresh
//                 className={`w-5 h-5 mr-1 ${isLoading ? "animate-spin" : ""}`}
//               />
//             }
//             onClick={() => fetchTransactions()}
//             disabled={isLoading}
//           >
//             {isLoading ? "loading" : "refresh"}
//           </Button>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-300">
//             <thead className="bg-gray-50 dark:bg-dark-300">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   transactionDate
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   transactionType
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   transactionAmount
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   transactionWorkspace
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   transactionDescription
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
//                   transactionStatus
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white dark:bg-dark-200 divide-y divide-gray-200 dark:divide-dark-300">
//               {filteredTransactions.length > 0 ? (
//                 filteredTransactions.map((transaction) => (
//                   <tr key={transaction.id}>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
//                       {formatDate(transaction.date)}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       {getTypeBadge(transaction.type)}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                       {formatAmount(transaction.amount)}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
//                       {transaction.workspace}
//                     </td>
//                     <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
//                       {transaction.description}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       {getStatusBadge(transaction.status)}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400"
//                   >
//                     {isLoading ? "loading" : "No transactions found"}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </Card>

//       {/* Modals */}
//       {/* <RechargeModal />
//       <PaymentModal />
//       <ToastContainer /> */}
//     </div>
//   );
// }
