import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { Activity, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Toaster } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  LANGUAGE_NATIVE_LABELS,
  resolveAppLanguage,
  type AppLanguage,
} from '@/lib/i18n'
import { cn } from '@/lib/utils'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  const { t, i18n } = useTranslation('common')

  const currentLanguage = resolveAppLanguage(i18n.language)

  const setLanguage = (lng: AppLanguage) => {
    void i18n.changeLanguage(lng)
  }

  return (
    <div className="flex min-h-screen">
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
        <nav className="flex-1 p-4">
          <Link
            to="/patients"
            search={{ sort: 'appointmentDate_desc' }}
            className={cn(
              'flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              '[&.active]:bg-sidebar-accent [&.active]:text-sidebar-accent-foreground',
            )}
            activeProps={{ className: 'active' }}
          >
            {t('appSubtitle')}
          </Link>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b bg-card px-4 py-3 lg:px-8">
          <div className="lg:hidden">
            <p className="font-semibold">{t('appName')}</p>
            <p className="text-xs text-muted-foreground">{t('appSubtitle')}</p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="ml-auto gap-2"
                aria-label={t('language')}
              >
                <Globe className="h-4 w-4" aria-hidden />
                {LANGUAGE_NATIVE_LABELS[currentLanguage]}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage('en')}>
                {LANGUAGE_NATIVE_LABELS.en}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('tr')}>
                {LANGUAGE_NATIVE_LABELS.tr}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>

      <Toaster richColors closeButton position="top-right" />
      {import.meta.env.DEV ? <TanStackRouterDevtools position="bottom-right" /> : null}
    </div>
  )
}
