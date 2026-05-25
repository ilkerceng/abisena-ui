import { useTranslation } from 'react-i18next'

import { LanguageSwitcher } from '@/components/layout/language-switcher'

export function AppTopBar() {
  const { t } = useTranslation('common')

  return (
    <header className="flex shrink-0 items-center justify-between border-b bg-card px-4 py-3 lg:px-8">
      <div className="lg:hidden">
        <p className="font-semibold">{t('appName')}</p>
        <p className="text-xs text-muted-foreground">{t('appSubtitle')}</p>
      </div>

      <div className="ml-auto">
        <LanguageSwitcher />
      </div>
    </header>
  )
}
