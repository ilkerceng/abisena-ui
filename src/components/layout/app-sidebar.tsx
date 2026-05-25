import { Link } from '@tanstack/react-router'
import { Activity } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { mainNavItems } from '@/config/nav'
import { cn } from '@/lib/utils'

export function AppSidebar() {
  const { t } = useTranslation('common')

  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex">
      <div className="flex items-center gap-3 border-b border-sidebar-border px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <Activity className="h-5 w-5" aria-hidden />
        </div>
        <div>
          <p className="font-semibold">{t('appName')}</p>
          <p className="text-xs text-sidebar-foreground/70">{t('appSubtitle')}</p>
        </div>
      </div>

      <nav className="flex-1 p-4" aria-label={t('nav.main')}>
        <ul className="space-y-1">
          {mainNavItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                search={item.search}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                  '[&.active]:bg-sidebar-accent [&.active]:text-sidebar-accent-foreground',
                )}
                activeProps={{ className: 'active' }}
              >
                <item.icon className="h-4 w-4 shrink-0" aria-hidden />
                {t(item.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
