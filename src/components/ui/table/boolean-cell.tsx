import { useTranslation } from 'react-i18next'

interface BooleanCellProps {
  value: boolean
}

export function BooleanCell({ value }: BooleanCellProps) {
  const { t } = useTranslation('common')

  return <span>{value ? t('yes') : t('no')}</span>
}
