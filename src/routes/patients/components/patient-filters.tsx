import { Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FilterSelect } from '@/routes/patients/components/filter-select'
import { usePatientSearchParams } from '@/routes/patients/hooks/use-patient-search-params'
import {
  PATIENT_DEPARTMENTS,
  PATIENT_PRIORITIES,
  PATIENT_STATUSES,
  type PatientDepartment,
  type PatientPriority,
  type PatientStatus,
} from '@/routes/patients/types/patient.types'

export function PatientFilters() {
  const { t } = useTranslation('patients')
  const { t: tc } = useTranslation('common')
  const {
    params,
    setSearch,
    setStatus,
    setDepartment,
    setPriority,
    clearFilters,
    hasActiveFilters,
  } = usePatientSearchParams()

  const [searchInput, setSearchInput] = useState(params.search ?? '')

  useEffect(() => {
    setSearchInput(params.search ?? '')
  }, [params.search])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (searchInput !== (params.search ?? '')) {
        setSearch(searchInput)
      }
    }, 300)
    return () => window.clearTimeout(timer)
  }, [searchInput, params.search, setSearch])

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          className="pl-9"
          placeholder={t('searchPlaceholder')}
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          aria-label={t('searchPlaceholder')}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FilterSelect<PatientStatus | 'all'>
          label={t('filters.status')}
          value={params.status ?? 'all'}
          onValueChange={(value) =>
            setStatus(value === 'all' ? undefined : value)
          }
          options={[
            { value: 'all', label: t('filters.all') },
            ...PATIENT_STATUSES.map((status) => ({
              value: status,
              label: t(`status.${status}`),
            })),
          ]}
        />

        <FilterSelect<PatientDepartment | 'all'>
          label={t('filters.department')}
          value={params.department ?? 'all'}
          onValueChange={(value) =>
            setDepartment(value === 'all' ? undefined : value)
          }
          options={[
            { value: 'all', label: t('filters.all') },
            ...PATIENT_DEPARTMENTS.map((department) => ({
              value: department,
              label: t(`department.${department}`),
            })),
          ]}
        />

        <FilterSelect<PatientPriority | 'all'>
          label={t('filters.priority')}
          value={params.priority ?? 'all'}
          onValueChange={(value) =>
            setPriority(value === 'all' ? undefined : value)
          }
          options={[
            { value: 'all', label: t('filters.all') },
            ...PATIENT_PRIORITIES.map((priority) => ({
              value: priority,
              label: t(`priority.${priority}`),
            })),
          ]}
        />

        {hasActiveFilters ? (
          <div className="flex items-end">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={clearFilters}
            >
              <X className="h-4 w-4" aria-hidden />
              {tc('clearFilters')}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
