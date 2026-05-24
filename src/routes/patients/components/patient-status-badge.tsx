import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import {
  normalizeStatus,
  type PatientStatus,
} from '@/routes/patients/types/patient.types'

const statusVariant: Record<
  PatientStatus,
  'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'info'
> = {
  waiting: 'warning',
  in_examination: 'info',
  completed: 'success',
  cancelled: 'destructive',
}

interface PatientStatusBadgeProps {
  status: string
}

export function PatientStatusBadge({ status }: PatientStatusBadgeProps) {
  const { t } = useTranslation('patients')
  const key = normalizeStatus(status)

  return (
    <Badge variant={statusVariant[key]}>{t(`status.${key}`)}</Badge>
  )
}
