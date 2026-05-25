import { Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'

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

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation('common')
  const currentLanguage = resolveAppLanguage(i18n.language)

  const setLanguage = (lng: AppLanguage) => {
    void i18n.changeLanguage(lng)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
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
  )
}
