import { Users, type LucideIcon } from 'lucide-react'

export type NavItem = {
  to: string
  labelKey: string
  icon: LucideIcon
  search?: Record<string, string>
}

export const mainNavItems: NavItem[] = [
  {
    to: '/patients',
    labelKey: 'nav.patients',
    icon: Users,
    search: { sort: 'appointmentDate_desc' },
  },
]
