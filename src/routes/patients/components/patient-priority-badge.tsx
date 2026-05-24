import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import {
  normalizePriority,
  type PatientPriority,
} from '@/routes/patients/types/patient.types'

const priorityVariant: Record<
  PatientPriority,
  'default' | 'secondary' | 'destructive' | 'warning'
> = {
  urgent: 'destructive',
  normal: 'secondary',
}

interface PatientPriorityBadgeProps {
  priority: string
}

export function PatientPriorityBadge({ priority }: PatientPriorityBadgeProps) {
  const { t } = useTranslation('patients')
  const key = normalizePriority(priority)

  return (
    <Badge variant={priorityVariant[key]}>{t(`priority.${key}`)}</Badge>
  )
}
