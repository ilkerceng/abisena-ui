import { useTranslation } from 'react-i18next'

export function AppFooter() {
  const { t } = useTranslation('common')
  const year = new Date().getFullYear()

  return (
    <footer className="shrink-0 border-t bg-card px-4 py-4 lg:px-8">
      <p className="text-center text-xs text-muted-foreground sm:text-left">
        {t('footer.copyright', { year })}
      </p>
    </footer>
  )
}
