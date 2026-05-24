import { createFileRoute } from '@tanstack/react-router'
import { AlertCircle, Plus, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { EmptyState } from '@/components/empty-state'
import { PageHeader } from '@/components/page-header'
import { RefetchButton } from '@/components/refetch-button'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { PatientFilters } from '@/routes/patients/components/patient-filters'
import { PatientFormDialog } from '@/routes/patients/components/patient-form-dialog'
import { PatientTable } from '@/routes/patients/components/patient-table'
import { usePatientSearchParams } from '@/routes/patients/hooks/use-patient-search-params'
import { usePatients } from '@/routes/patients/hooks/use-patients'
import { patientSearchParamsSchema } from '@/routes/patients/schemas/patient-schema'
import { filterPatients } from '@/routes/patients/utils/patient-filtering'
import { sortPatients } from '@/routes/patients/utils/patient-sorting'

export const Route = createFileRoute('/patients/')({
  validateSearch: (search) => patientSearchParamsSchema.parse(search),
  component: PatientsPage,
})

function PatientsPage() {
  const { t, i18n } = useTranslation('patients')
  const { t: tc } = useTranslation('common')
  const { params } = usePatientSearchParams()
  const locale = i18n.language.startsWith('tr') ? 'tr' : 'en'

  const {
    patients,
    isLoading,
    isFetching,
    isError,
    refetch,
    createPatient,
    updatePatient,
    deletePatient,
    isCreating,
    isUpdating,
    isDeleting,
  } = usePatients()

  const [createOpen, setCreateOpen] = useState(false)

  const filteredPatients = useMemo(() => {
    const filtered = filterPatients(patients, params, locale)
    return sortPatients(filtered, params.sort ?? 'appointmentDate_desc')
  }, [patients, params, locale])

  const hasFilters = Boolean(
    params.search || params.status || params.department || params.priority,
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('title')}
        description={t('subtitle')}
        actions={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden />
            {t('addPatient')}
          </Button>
        }
      />

      <Card>
        <CardContent className="space-y-4 p-4 sm:p-6">
          <PatientFilters />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {hasFilters
                ? t('filteredPatients', {
                    count: filteredPatients.length,
                    total: patients.length,
                  })
                : t('totalPatients', { count: patients.length })}
            </p>
            <RefetchButton
              isFetching={isFetching}
              onRefetch={refetch}
              size="sm"
            />
          </div>

          {isLoading ? <PatientsTableSkeleton /> : null}

          {isError ? (
            <EmptyState
              icon={AlertCircle}
              title={t('loadError')}
              description={t('emptyDescription')}
              action={
                <RefetchButton
                  isFetching={isFetching}
                  onRefetch={refetch}
                  label={tc('retry')}
                />
              }
            />
          ) : null}

          {!isLoading && !isError && patients.length === 0 ? (
            <EmptyState
              icon={Users}
              title={t('empty')}
              description={t('emptyDescription')}
              action={
                <Button onClick={() => setCreateOpen(true)}>
                  <Plus className="h-4 w-4" aria-hidden />
                  {t('addPatient')}
                </Button>
              }
            />
          ) : null}

          {!isLoading && !isError && patients.length > 0 && filteredPatients.length === 0 ? (
            <EmptyState
              icon={Users}
              title={tc('noResults')}
              description={tc('noResultsDescription')}
            />
          ) : null}

          {!isLoading && !isError && filteredPatients.length > 0 ? (
            <PatientTable
              patients={filteredPatients}
              onUpdate={updatePatient}
              onDelete={deletePatient}
              isUpdating={isUpdating}
              isDeleting={isDeleting}
            />
          ) : null}
        </CardContent>
      </Card>

      <PatientFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        mode="create"
        isSubmitting={isCreating}
        onSubmit={async (values) => {
          await createPatient(values)
          toast.success(t('toast.created'))
        }}
      />
    </div>
  )
}

function PatientsTableSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} className="h-12 w-full" />
      ))}
    </div>
  )
}
