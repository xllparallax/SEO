import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { userQueryOptions } from '../lib/api'
import {
  LuLayoutDashboard,
  LuFileChartColumn,
  LuChartPie,
  LuSettings,
  LuMessagesSquare,
  LuStore,
  LuWorkflow,
  LuDatabase,
  LuBell,
  LuChartColumn,
} from 'react-icons/lu'
import { RiRobot3Line } from 'react-icons/ri'
import { NavItem, Sidebar } from '../components/sidebar'
import logoNebula from '../../public/logo-ligth.webp'

const navItems: NavItem[] = [
  {
    path: '/agents/dashboard',
    label: 'Dashboard',
    icon: <LuLayoutDashboard size={16} />,
    to: '/agents/dashboard',
  },
  {
    path: '/agents/restaurants',
    label: 'Restaurants',
    icon: <LuStore size={16} />,
    to: '/agents/restaurants',
  },
  {
    path: '/agents/config',
    label: 'Agents',
    icon: <RiRobot3Line size={16} />,
    to: '/agents/config',
  },
  {
    path: '/agents/messages',
    label: 'Chat',
    icon: <LuMessagesSquare size={16} />,
    to: '/agents/messages',
  },
  {
    path: '/agents/n8n',
    label: 'N8N flow',
    icon: <LuWorkflow size={16} />,
    to: '/agents/n8n',
  },
  {
    path: '/agents/apparta',
    label: 'Appart',
    icon: <LuDatabase size={16} />,
    to: '/agents/apparta',
  },
  {
    path: '/agents/notifications',
    label: 'Notifications',
    icon: <LuBell size={16} />,
    to: '/agents/notifications',
  },
  {
    path: '/agents/metrics',
    label: 'Metrics',
    icon: <LuChartColumn size={16} />,
    to: '/agents/metrics',
  },
  // {
  //   path: "/agents/analytics",
  //   label: "Analytics",
  //   icon: <LuChartPie size={16} />,
  // },
  // {
  //   path: "/agents/settings",
  //   label: "Settings",
  //   icon: <LuSettings size={16} />,
  // },
]

const organization = {
  name: 'Nebula ',
  description: 'Purchase account management',
  logoUrl: logoNebula,
}

const user = {
  name: 'Jack Sparrow',
  role: 'Admin',
  avatarUrl: 'https://v0.dev/placeholder.svg?height=40&width=40',
}

export const Route = createFileRoute('/_agents')({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient

    try {
      await queryClient.fetchQuery(userQueryOptions)
    } catch (error) {
      console.log('error', { error })
      throw redirect({
        to: '/login',
      })
    }
  },
  component: () => {
    return (
      <main className="flex h-screen">
        <Sidebar navItems={navItems} organization={organization} user={user} />
        <section className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </section>
      </main>
    )
  },
})
