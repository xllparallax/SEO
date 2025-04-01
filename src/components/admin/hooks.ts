// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { create } from "zustand";
// import { format, subDays } from "date-fns";
// import { User, Workspace, Client, Service, TokenTransaction } from "@/types";

// // @ts-check

// export interface User {
//   email: string;
//   role: "super-admin" | "admin" | "client";
//   workspace: string;
//   name?: string;
// }

// export interface AuthState {
//   user: User | null;
//   token: string | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
// }

// export interface ThemeState {
//   isDarkMode: boolean;
//   toggleTheme: () => void;
// }

// export interface SidebarState {
//   isCollapsed: boolean;
//   toggleSidebar: () => void;
// }

// export interface LanguageState {
//   language: "es" | "en";
//   setLanguage: (lang: "es" | "en") => void;
// }

// export interface Module {
//   id: string;
//   name: string;
//   path: string;
//   icon: string;
// }

// export interface NotificationItem {
//   id: number;
//   type: "error" | "warning" | "info" | "success";
//   title: string;
//   description: string;
//   date: string;
//   read: boolean;
// }

// export interface NotificationsState {
//   notifications: NotificationItem[];
//   markAsRead: (id: number) => void;
//   markAllAsRead: () => void;
// }

// export interface DateFilterOption {
//   value: string;
//   label: string;
// }

// export interface CategoryFilterOption {
//   value: string;
//   label: string;
// }

// export interface Workspace {
//   id: string;
//   name: string;
//   client: string;
//   status: "active" | "inactive";
//   tokensAvailable: number;
//   lastUpdated: string;
//   services: string[];
// }

// export interface WorkspacesState {
//   workspaces: Workspace[];
//   isLoading: boolean;
//   error: string | null;
//   selectedWorkspace: Workspace | null;
//   isModalOpen: boolean;
//   modalMode: "create" | "edit";

//   // Actions
//   fetchWorkspaces: () => Promise<void>;
//   createWorkspace: (
//     workspace: Omit<Workspace, "id" | "lastUpdated">
//   ) => Promise<void>;
//   updateWorkspace: (id: string, updates: Partial<Workspace>) => Promise<void>;
//   deleteWorkspace: (id: string) => Promise<void>;
//   toggleWorkspaceStatus: (id: string) => Promise<void>;
//   rechargeTokens: (id: string, amount: number) => Promise<void>;

//   // UI Actions
//   setSelectedWorkspace: (workspace: Workspace | null) => void;
//   openCreateModal: () => void;
//   openEditModal: (workspace: Workspace) => void;
//   closeModal: () => void;
// }

// export interface Client {
//   id: string;
//   name: string;
//   email: string;
//   status: "active" | "inactive";
// }

// export interface Service {
//   id: string;
//   name: string;
//   description: string;
//   tokenCost: number;
// }

// export interface ToastState {
//   toasts: Toast[];
//   addToast: (toast: Omit<Toast, "id">) => void;
//   removeToast: (id: string) => void;
// }

// export interface Toast {
//   id: string;
//   type: "success" | "error" | "warning" | "info";
//   message: string;
//   duration?: number;
// }

// export interface TokenTransaction {
//   id: string;
//   date: string;
//   type: "recharge" | "consumption";
//   amount: number;
//   workspace: string;
//   description: string;
//   status: "completed" | "pending" | "failed";
// }

// export interface TokensState {
//   transactions: TokenTransaction[];
//   isLoading: boolean;
//   error: string | null;
//   isRechargeModalOpen: boolean;
//   isPaymentModalOpen: boolean;
//   selectedWorkspace: string | null;
//   rechargeAmount: number;
//   areTokensCumulative: boolean;

//   // Actions
//   fetchTransactions: () => Promise<void>;
//   rechargeTokens: (workspaceId: string, amount: number) => Promise<boolean>;
//   processPayment: (paymentDetails: PaymentDetails) => Promise<boolean>;
//   toggleTokensCumulative: () => void;

//   // UI Actions
//   openRechargeModal: (workspaceId: string) => void;
//   closeRechargeModal: () => void;
//   openPaymentModal: () => void;
//   closePaymentModal: () => void;
//   setRechargeAmount: (amount: number) => void;
// }

// export interface PaymentDetails {
//   email: string;
//   cardNumber: string;
//   expiryDate: string;
//   cvv: string;
//   amount: number;
// }
// export const DEMO_USERS = [
//   {
//     email: "superadmin@nebula.com",
//     password: "nebula2024",
//     role: "super-admin" as const,
//     workspace: "nebula-core",
//     name: "Super Admin",
//   },
//   {
//     email: "admin@client.com",
//     password: "client123",
//     role: "admin" as const,
//     workspace: "demo-client",
//     name: "Admin Cliente",
//   },
// ];

// export const getModules = (language: "es" | "en") => [
//   {
//     id: "dashboard",
//     name: translations[language].dashboard,
//     path: "/dashboard",
//     icon: "MdDashboard",
//   },
//   {
//     id: "workspaces",
//     name: translations[language].workspaces,
//     path: "/workspaces",
//     icon: "MdWorkspaces",
//   },
//   {
//     id: "tokens",
//     name: translations[language].tokens,
//     path: "/tokens",
//     icon: "MdToken",
//   },
//   {
//     id: "collections",
//     name: translations[language].collections,
//     path: "/collections",
//     icon: "MdCollections",
//   },
//   {
//     id: "recipes",
//     name: translations[language].recipes,
//     path: "/recipes",
//     icon: "MdRestaurantMenu",
//   },
//   {
//     id: "content",
//     name: translations[language].content,
//     path: "/content",
//     icon: "MdArticle",
//   },
//   {
//     id: "seo",
//     name: translations[language].seo,
//     path: "/seo",
//     icon: "MdTrendingUp",
//   },
//   {
//     id: "blogs",
//     name: translations[language].blogs,
//     path: "/blogs",
//     icon: "MdRssFeed",
//   },
// ];

// export const findUserByCredentials = (
//   email: string,
//   password: string
// ): User | null => {
//   const user = DEMO_USERS.find(
//     (u) => u.email === email && u.password === password
//   );
//   if (!user) return null;

//   // Return user without password
//   const { password: _, ...userWithoutPassword } = user;
//   return userWithoutPassword;
// };

// // Dashboard mock data
// export const DASHBOARD_STATS = {
//   totalWorkspaces: 24,
//   activeClients: 18,
//   tokensConsumed: 1250000,
//   tokensRecharged: 2000000,
//   activeSubscriptions: 15,
// };

// export const MONTHLY_USAGE_DATA = [
//   { month: "Jan", tokens: 120000 },
//   { month: "Feb", tokens: 180000 },
//   { month: "Mar", tokens: 250000 },
//   { month: "Apr", tokens: 310000 },
//   { month: "May", tokens: 290000 },
//   { month: "Jun", tokens: 350000 },
//   { month: "Jul", tokens: 420000 },
//   { month: "Aug", tokens: 390000 },
//   { month: "Sep", tokens: 450000 },
//   { month: "Oct", tokens: 520000 },
//   { month: "Nov", tokens: 590000 },
//   { month: "Dec", tokens: 650000 },
// ];

// export const TOKEN_CONSUMPTION_BY_WORKSPACE = [
//   { name: "Workspace A", tokens: 350000 },
//   { name: "Workspace B", tokens: 280000 },
//   { name: "Workspace C", tokens: 220000 },
//   { name: "Workspace D", tokens: 180000 },
//   { name: "Workspace E", tokens: 120000 },
//   { name: "Others", tokens: 100000 },
// ];

// export const SERVICE_DISTRIBUTION = [
//   { name: "Content Generation", value: 45 },
//   { name: "Image Processing", value: 25 },
//   { name: "Data Analysis", value: 15 },
//   { name: "Translation", value: 10 },
//   { name: "Other Services", value: 5 },
// ];

// export const NOTIFICATIONS = [
//   {
//     id: 1,
//     type: "error",
//     title: "Token Limit Reached",
//     description: 'Workspace "Client X" has reached 90% of their token limit.',
//     date: format(subDays(new Date(), 0), "yyyy-MM-dd HH:mm"),
//     read: false,
//   },
//   {
//     id: 2,
//     type: "warning",
//     title: "Subscription Expiring",
//     description: "Three client subscriptions will expire in the next 7 days.",
//     date: format(subDays(new Date(), 1), "yyyy-MM-dd HH:mm"),
//     read: false,
//   },
//   {
//     id: 3,
//     type: "info",
//     title: "System Update",
//     description: "New features will be deployed on the platform next week.",
//     date: format(subDays(new Date(), 2), "yyyy-MM-dd HH:mm"),
//     read: true,
//   },
//   {
//     id: 4,
//     type: "success",
//     title: "New Client Onboarded",
//     description: 'Client "Acme Corp" has been successfully onboarded.',
//     date: format(subDays(new Date(), 3), "yyyy-MM-dd HH:mm"),
//     read: true,
//   },
//   {
//     id: 5,
//     type: "info",
//     title: "Maintenance Scheduled",
//     description: "System maintenance scheduled for Sunday, 2AM-4AM UTC.",
//     date: format(subDays(new Date(), 5), "yyyy-MM-dd HH:mm"),
//     read: true,
//   },
// ];

// // Workspaces mock data
// export const WORKSPACES: Workspace[] = [
//   {
//     id: "ws-001",
//     name: "Acme Corporation",
//     client: "Acme Inc.",
//     status: "active",
//     tokensAvailable: 750000,
//     lastUpdated: format(subDays(new Date(), 2), "yyyy-MM-dd HH:mm"),
//     services: ["content", "image", "translation"],
//   },
//   {
//     id: "ws-002",
//     name: "TechSolutions",
//     client: "TechSolutions LLC",
//     status: "active",
//     tokensAvailable: 1200000,
//     lastUpdated: format(subDays(new Date(), 5), "yyyy-MM-dd HH:mm"),
//     services: ["content", "data", "translation"],
//   },
//   {
//     id: "ws-003",
//     name: "Global Media",
//     client: "Global Media Group",
//     status: "active",
//     tokensAvailable: 950000,
//     lastUpdated: format(subDays(new Date(), 1), "yyyy-MM-dd HH:mm"),
//     services: ["content", "image", "data", "translation"],
//   },
//   {
//     id: "ws-004",
//     name: "FoodDelivery",
//     client: "Quick Bites Inc.",
//     status: "inactive",
//     tokensAvailable: 50000,
//     lastUpdated: format(subDays(new Date(), 15), "yyyy-MM-dd HH:mm"),
//     services: ["content", "image"],
//   },
//   {
//     id: "ws-005",
//     name: "HealthPlus",
//     client: "HealthPlus Medical",
//     status: "active",
//     tokensAvailable: 500000,
//     lastUpdated: format(subDays(new Date(), 7), "yyyy-MM-dd HH:mm"),
//     services: ["content", "data"],
//   },
//   {
//     id: "ws-006",
//     name: "EduTech",
//     client: "Education Technologies",
//     status: "active",
//     tokensAvailable: 800000,
//     lastUpdated: format(subDays(new Date(), 3), "yyyy-MM-dd HH:mm"),
//     services: ["content", "image", "translation"],
//   },
//   {
//     id: "ws-007",
//     name: "RetailGiant",
//     client: "Retail Solutions Inc.",
//     status: "inactive",
//     tokensAvailable: 100000,
//     lastUpdated: format(subDays(new Date(), 20), "yyyy-MM-dd HH:mm"),
//     services: ["content"],
//   },
//   {
//     id: "ws-008",
//     name: "TravelExplorer",
//     client: "Global Travels",
//     status: "active",
//     tokensAvailable: 650000,
//     lastUpdated: format(subDays(new Date(), 4), "yyyy-MM-dd HH:mm"),
//     services: ["content", "image", "translation"],
//   },
// ];

// // Clients mock data
// export const CLIENTS: Client[] = [
//   {
//     id: "client-001",
//     name: "Acme Inc.",
//     email: "contact@acme.com",
//     status: "active",
//   },
//   {
//     id: "client-002",
//     name: "TechSolutions LLC",
//     email: "info@techsolutions.com",
//     status: "active",
//   },
//   {
//     id: "client-003",
//     name: "Global Media Group",
//     email: "media@globalmedia.com",
//     status: "active",
//   },
//   {
//     id: "client-004",
//     name: "Quick Bites Inc.",
//     email: "support@quickbites.com",
//     status: "inactive",
//   },
//   {
//     id: "client-005",
//     name: "HealthPlus Medical",
//     email: "info@healthplus.com",
//     status: "active",
//   },
//   {
//     id: "client-006",
//     name: "Education Technologies",
//     email: "contact@edutech.com",
//     status: "active",
//   },
//   {
//     id: "client-007",
//     name: "Retail Solutions Inc.",
//     email: "info@retailsolutions.com",
//     status: "inactive",
//   },
//   {
//     id: "client-008",
//     name: "Global Travels",
//     email: "bookings@globaltravels.com",
//     status: "active",
//   },
// ];

// // Services mock data
// export const SERVICES: Service[] = [
//   {
//     id: "content",
//     name: "Content Generation",
//     description:
//       "AI-powered content creation for blogs, articles, and marketing materials",
//     tokenCost: 100,
//   },
//   {
//     id: "image",
//     name: "Image Processing",
//     description: "Image generation, editing, and optimization",
//     tokenCost: 250,
//   },
//   {
//     id: "data",
//     name: "Data Analysis",
//     description: "Data processing, analysis, and visualization",
//     tokenCost: 150,
//   },
//   {
//     id: "translation",
//     name: "Translation",
//     description: "Multi-language translation and localization",
//     tokenCost: 80,
//   },
// ];

// // Token transactions mock data
// export const TOKEN_TRANSACTIONS: TokenTransaction[] = [
//   {
//     id: "tx-001",
//     date: format(subDays(new Date(), 1), "yyyy-MM-dd HH:mm"),
//     type: "recharge",
//     amount: 500000,
//     workspace: "Acme Corporation",
//     description: "Monthly token recharge",
//     status: "completed",
//   },
//   {
//     id: "tx-002",
//     date: format(subDays(new Date(), 2), "yyyy-MM-dd HH:mm"),
//     type: "consumption",
//     amount: 75000,
//     workspace: "Acme Corporation",
//     description: "Content generation service usage",
//     status: "completed",
//   },
//   {
//     id: "tx-003",
//     date: format(subDays(new Date(), 3), "yyyy-MM-dd HH:mm"),
//     type: "recharge",
//     amount: 1000000,
//     workspace: "TechSolutions",
//     description: "Quarterly token package",
//     status: "completed",
//   },
//   {
//     id: "tx-004",
//     date: format(subDays(new Date(), 4), "yyyy-MM-dd HH:mm"),
//     type: "consumption",
//     amount: 120000,
//     workspace: "TechSolutions",
//     description: "Data analysis service usage",
//     status: "completed",
//   },
//   {
//     id: "tx-005",
//     date: format(subDays(new Date(), 5), "yyyy-MM-dd HH:mm"),
//     type: "recharge",
//     amount: 300000,
//     workspace: "Global Media",
//     description: "Additional tokens purchase",
//     status: "completed",
//   },
//   {
//     id: "tx-006",
//     date: format(subDays(new Date(), 6), "yyyy-MM-dd HH:mm"),
//     type: "consumption",
//     amount: 45000,
//     workspace: "Global Media",
//     description: "Translation service usage",
//     status: "completed",
//   },
//   {
//     id: "tx-007",
//     date: format(subDays(new Date(), 7), "yyyy-MM-dd HH:mm"),
//     type: "recharge",
//     amount: 200000,
//     workspace: "HealthPlus",
//     description: "Monthly token recharge",
//     status: "completed",
//   },
//   {
//     id: "tx-008",
//     date: format(subDays(new Date(), 8), "yyyy-MM-dd HH:mm"),
//     type: "consumption",
//     amount: 35000,
//     workspace: "HealthPlus",
//     description: "Content generation service usage",
//     status: "completed",
//   },
//   {
//     id: "tx-009",
//     date: format(subDays(new Date(), 9), "yyyy-MM-dd HH:mm"),
//     type: "recharge",
//     amount: 400000,
//     workspace: "EduTech",
//     description: "Monthly token recharge",
//     status: "completed",
//   },
//   {
//     id: "tx-010",
//     date: format(subDays(new Date(), 10), "yyyy-MM-dd HH:mm"),
//     type: "consumption",
//     amount: 85000,
//     workspace: "EduTech",
//     description: "Image processing service usage",
//     status: "completed",
//   },
//   {
//     id: "tx-011",
//     date: format(subDays(new Date(), 11), "yyyy-MM-dd HH:mm"),
//     type: "recharge",
//     amount: 150000,
//     workspace: "TravelExplorer",
//     description: "Additional tokens purchase",
//     status: "completed",
//   },
//   {
//     id: "tx-012",
//     date: format(subDays(new Date(), 12), "yyyy-MM-dd HH:mm"),
//     type: "consumption",
//     amount: 25000,
//     workspace: "TravelExplorer",
//     description: "Translation service usage",
//     status: "completed",
//   },
// ];

// export const useTokensStore = create<TokensState>((set, get) => ({
//   transactions: TOKEN_TRANSACTIONS,
//   isLoading: false,
//   error: null,
//   isRechargeModalOpen: false,
//   isPaymentModalOpen: false,
//   selectedWorkspace: null,
//   rechargeAmount: 100000,
//   areTokensCumulative: true,

//   fetchTransactions: async () => {
//     set({ isLoading: true, error: null });

//     try {
//       // In a real app, this would be an API call
//       // For now, we'll just simulate a delay
//       await new Promise((resolve) => setTimeout(resolve, 500));

//       // Use the mock data
//       set({ transactions: TOKEN_TRANSACTIONS, isLoading: false });
//       return;
//     } catch (error: any) {
//       set({ error: "Failed to fetch transactions", isLoading: false });
//     }
//   },

//   rechargeTokens: async (workspaceId, amount) => {
//     set({ isLoading: true, error: null });

//     try {
//       // In a real app, this would be an API call
//       // For now, we'll just simulate a delay
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       // Find the workspace
//       const workspace = WORKSPACES.find((w) => w.id === workspaceId);
//       if (!workspace) {
//         set({ error: "Workspace not found", isLoading: false });
//         return false;
//       }

//       // Create a new transaction
//       const newTransaction: TokenTransaction = {
//         id: `tx-${Date.now()}`,
//         date: format(new Date(), "yyyy-MM-dd HH:mm"),
//         type: "recharge",
//         amount,
//         workspace: workspace.name,
//         description: "Manual token recharge",
//         status: "completed",
//       };

//       // Update the state
//       set((state) => ({
//         transactions: [newTransaction, ...state.transactions],
//         isLoading: false,
//         isRechargeModalOpen: false,
//       }));

//       return true;
//     } catch (error) {
//       set({ error: "Failed to recharge tokens", isLoading: false });
//       return false;
//     }
//   },

//   processPayment: async (paymentDetails) => {
//     set({ isLoading: true, error: null });

//     try {
//       // In a real app, this would be an API call to a payment processor
//       // For now, we'll just simulate a delay
//       await new Promise((resolve) => setTimeout(resolve, 1500));

//       // Validate card number (simple validation for demo)
//       if (paymentDetails.cardNumber.length < 16) {
//         set({ error: "Invalid card number", isLoading: false });
//         return false;
//       }

//       // Close the payment modal
//       set({ isLoading: false, isPaymentModalOpen: false });

//       // If we have a selected workspace, recharge tokens
//       const { selectedWorkspace, rechargeAmount } = get();
//       if (selectedWorkspace) {
//         return await get().rechargeTokens(selectedWorkspace, rechargeAmount);
//       }

//       return true;
//     } catch (error) {
//       set({ error: "Payment processing failed", isLoading: false });
//       return false;
//     }
//   },

//   toggleTokensCumulative: () => {
//     set((state) => ({ areTokensCumulative: !state.areTokensCumulative }));
//   },

//   openRechargeModal: (workspaceId) => {
//     set({ selectedWorkspace: workspaceId, isRechargeModalOpen: true });
//   },

//   closeRechargeModal: () => {
//     set({ isRechargeModalOpen: false });
//   },

//   openPaymentModal: () => {
//     set({ isPaymentModalOpen: true, isRechargeModalOpen: false });
//   },

//   closePaymentModal: () => {
//     set({ isPaymentModalOpen: false });
//   },
// //
//   setRechargeAmount: (amount) => {
//     set({ rechargeAmount: amount });
//   },
// }));
